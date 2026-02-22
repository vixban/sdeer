import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { ProviderInput } from "@shared/routes";
import { z } from "zod";

// Helper for generic parse errors
function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useProviders(category?: string) {
  return useQuery({
    queryKey: [api.providers.list.path, category],
    queryFn: async () => {
      const url = new URL(api.providers.list.path, window.location.origin);
      if (category) {
        url.searchParams.append("category", category);
      }
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch providers");
      const data = await res.json();
      return parseWithLogging(api.providers.list.responses[200], data, "providers.list");
    },
  });
}

export function useProvider(id: number) {
  return useQuery({
    queryKey: [api.providers.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.providers.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch provider");
      const data = await res.json();
      return parseWithLogging(api.providers.get.responses[200], data, "providers.get");
    },
    enabled: !!id,
  });
}

export function useCreateProvider() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: ProviderInput) => {
      const validated = api.providers.create.input.parse(data);
      const res = await fetch(api.providers.create.path, {
        method: api.providers.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.providers.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create provider");
      }
      return parseWithLogging(api.providers.create.responses[201], await res.json(), "providers.create");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.providers.list.path] });
    },
  });
}

export function useUpdateProvider() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<ProviderInput>) => {
      const validated = api.providers.update.input.parse(updates);
      const url = buildUrl(api.providers.update.path, { id });
      const res = await fetch(url, {
        method: api.providers.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.providers.update.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 404) throw new Error("Provider not found");
        throw new Error("Failed to update provider");
      }
      return parseWithLogging(api.providers.update.responses[200], await res.json(), "providers.update");
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: [api.providers.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.providers.get.path, variables.id] });
    },
  });
}

export function useDeleteProvider() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.providers.delete.path, { id });
      const res = await fetch(url, { 
        method: api.providers.delete.method, 
        credentials: "include" 
      });
      if (res.status === 404) throw new Error("Provider not found");
      if (!res.ok) throw new Error("Failed to delete provider");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.providers.list.path] });
    },
  });
}
