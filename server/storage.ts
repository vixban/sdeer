import { db } from "./db";
import {
  serviceProviders,
  type CreateProviderRequest,
  type UpdateProviderRequest,
  type ServiceProvider
} from "@shared/schema";
import { eq, ilike } from "drizzle-orm";

export interface IStorage {
  getProviders(category?: string): Promise<ServiceProvider[]>;
  getProvider(id: number): Promise<ServiceProvider | undefined>;
  createProvider(provider: CreateProviderRequest): Promise<ServiceProvider>;
  updateProvider(id: number, updates: UpdateProviderRequest): Promise<ServiceProvider | undefined>;
  deleteProvider(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProviders(category?: string): Promise<ServiceProvider[]> {
    if (category) {
      return await db.select().from(serviceProviders).where(ilike(serviceProviders.specialty, category));
    }
    return await db.select().from(serviceProviders);
  }

  async getProvider(id: number): Promise<ServiceProvider | undefined> {
    const [provider] = await db.select().from(serviceProviders).where(eq(serviceProviders.id, id));
    return provider;
  }

  async createProvider(provider: CreateProviderRequest): Promise<ServiceProvider> {
    const [newProvider] = await db.insert(serviceProviders).values(provider).returning();
    return newProvider;
  }

  async updateProvider(id: number, updates: UpdateProviderRequest): Promise<ServiceProvider | undefined> {
    const [updated] = await db.update(serviceProviders)
      .set(updates)
      .where(eq(serviceProviders.id, id))
      .returning();
    return updated;
  }

  async deleteProvider(id: number): Promise<void> {
    await db.delete(serviceProviders).where(eq(serviceProviders.id, id));
  }
}

export const storage = new DatabaseStorage();
