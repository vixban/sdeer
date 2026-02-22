import { useState } from "react";
import { useProviders, useCreateProvider, useUpdateProvider, useDeleteProvider } from "@/hooks/use-providers";
import { ProviderForm } from "@/components/providers/ProviderForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, ShieldCheck, Loader2 } from "lucide-react";
import type { InsertServiceProvider } from "@shared/schema";
import type { ProviderResponse } from "@shared/routes";

export default function AdminDashboard() {
  const { data: providers, isLoading } = useProviders();
  const createMutation = useCreateProvider();
  const updateMutation = useUpdateProvider();
  const deleteMutation = useDeleteProvider();

  const [createOpen, setCreateOpen] = useState(false);
  const [editingProvider, setEditingProvider] = useState<ProviderResponse | null>(null);

  const handleCreate = (data: InsertServiceProvider) => {
    createMutation.mutate(data, {
      onSuccess: () => setCreateOpen(false)
    });
  };

  const handleUpdate = (data: InsertServiceProvider) => {
    if (!editingProvider) return;
    updateMutation.mutate({ id: editingProvider.id, ...data }, {
      onSuccess: () => setEditingProvider(null)
    });
  };

  return (
    <div className="min-h-screen bg-muted/10 pb-20">
      <div className="bg-card border-b border-border/50 pt-10 pb-8 shadow-sm">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-primary font-medium mb-3">
              <ShieldCheck className="w-5 h-5" /> Administrator Mode
            </div>
            <h1 className="font-display text-4xl font-bold text-foreground">
              Provider Management
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Add, update, or remove service providers from the community directory.
            </p>
          </div>

          <Dialog open={createOpen} onOpenChange={setCreateOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-xl h-12 px-6 bg-foreground text-background hover:bg-foreground/90 shadow-lg">
                <Plus className="w-5 h-5 mr-2" /> Add New Provider
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-xl rounded-2xl">
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">Add Service Provider</DialogTitle>
                <DialogDescription>
                  Enter the details of the professional to list them in the directory.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <ProviderForm onSubmit={handleCreate} isPending={createMutation.isPending} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-10">
        <div className="bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
              <p>Loading database...</p>
            </div>
          ) : providers?.length === 0 ? (
            <div className="text-center py-20 px-4">
              <p className="text-muted-foreground">No providers found in the database. Add one to get started.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-muted/50 border-b border-border text-sm font-medium text-muted-foreground">
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Category / Specialty</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {providers?.map((provider) => (
                    <tr key={provider.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-6 py-4 font-medium text-foreground">
                        {provider.name}
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="outline" className="font-normal border-border bg-background rounded-md">
                          {provider.specialty}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 font-mono text-sm text-muted-foreground">
                        {provider.contactNumber}
                      </td>
                      <td className="px-6 py-4">
                        {provider.isVerified ? (
                          <span className="inline-flex items-center gap-1.5 text-sm text-green-600 font-medium">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span> Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-sm text-amber-600 font-medium">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span> Unverified
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Dialog 
                            open={editingProvider?.id === provider.id} 
                            onOpenChange={(open) => setEditingProvider(open ? provider : null)}
                          >
                            <DialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-primary/10 hover:text-primary">
                                <Pencil className="w-4 h-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="sm:max-w-xl rounded-2xl">
                              <DialogHeader>
                                <DialogTitle className="font-display text-2xl">Edit Provider</DialogTitle>
                                <DialogDescription>
                                  Update details for {provider.name}.
                                </DialogDescription>
                              </DialogHeader>
                              <div className="py-4">
                                <ProviderForm 
                                  defaultValues={provider} 
                                  onSubmit={handleUpdate} 
                                  isPending={updateMutation.isPending} 
                                />
                              </div>
                            </DialogContent>
                          </Dialog>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg hover:bg-destructive/10 hover:text-destructive text-muted-foreground">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="rounded-2xl">
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Provider</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to remove <strong>{provider.name}</strong> from the directory? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  className="rounded-xl bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                                  onClick={() => deleteMutation.mutate(provider.id)}
                                >
                                  Delete Permanently
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
