import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProviderSchema, type InsertServiceProvider } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2 } from "lucide-react";

interface ProviderFormProps {
  defaultValues?: Partial<InsertServiceProvider>;
  onSubmit: (data: InsertServiceProvider) => void;
  isPending: boolean;
}

const CATEGORIES = [
  "Plumbing",
  "Electrical",
  "Carpentry",
  "Cleaning",
  "Landscaping",
  "HVAC",
  "General Repair",
  "Other"
];

export function ProviderForm({ defaultValues, onSubmit, isPending }: ProviderFormProps) {
  const form = useForm<InsertServiceProvider>({
    resolver: zodResolver(insertProviderSchema),
    defaultValues: {
      name: defaultValues?.name || "",
      specialty: defaultValues?.specialty || "",
      contactNumber: defaultValues?.contactNumber || "",
      description: defaultValues?.description || "",
      isVerified: defaultValues?.isVerified ?? true,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Provider Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe or Acme Repairs" className="rounded-xl bg-muted/50 focus-visible:bg-background" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="specialty"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Specialty</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="rounded-xl bg-muted/50 focus:bg-background">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-xl">
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat} className="rounded-lg">{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="contactNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Number</FormLabel>
                <FormControl>
                  <Input placeholder="(555) 123-4567" className="rounded-xl bg-muted/50 focus-visible:bg-background" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Tell residents about their services..." 
                  className="resize-none h-24 rounded-xl bg-muted/50 focus-visible:bg-background"
                  {...field} 
                  value={field.value || ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          disabled={isPending} 
          className="w-full rounded-xl bg-gradient-primary h-12 text-base font-semibold mt-4"
        >
          {isPending && <Loader2 className="w-5 h-5 mr-2 animate-spin" />}
          {isPending ? "Saving..." : "Save Provider"}
        </Button>
      </form>
    </Form>
  );
}
