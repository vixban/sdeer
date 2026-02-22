import { useParams, Link } from "wouter";
import { useProviders } from "@/hooks/use-providers";
import { ProviderCard } from "@/components/providers/ProviderCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, SearchX, Loader2 } from "lucide-react";

export default function CategoryView() {
  const params = useParams();
  const categoryName = params.name ? decodeURIComponent(params.name) : "";
  const { data: providers, isLoading, error } = useProviders(categoryName);

  return (
    <div className="min-h-screen bg-muted/20 pb-20">
      {/* Header Area */}
      <div className="bg-card border-b border-border/50 pt-10 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <Button variant="ghost" size="sm" asChild className="mb-6 -ml-3 text-muted-foreground hover:text-foreground">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Categories
            </Link>
          </Button>
          
          <h1 className="font-display text-4xl font-bold text-foreground">
            {categoryName} Professionals
          </h1>
          <p className="text-muted-foreground mt-3 text-lg max-w-2xl">
            Trusted {categoryName.toLowerCase()} experts available for the community.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 mt-12">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
            <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
            <p>Loading verified professionals...</p>
          </div>
        ) : error ? (
          <div className="p-8 rounded-2xl bg-destructive/10 border border-destructive/20 text-center text-destructive max-w-lg mx-auto">
            <p className="font-medium">Failed to load providers. Please try again later.</p>
          </div>
        ) : providers?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 px-4 text-center max-w-md mx-auto">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <SearchX className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">No professionals found</h3>
            <p className="text-muted-foreground mb-8">
              We currently don't have any verified {categoryName.toLowerCase()} professionals in our directory.
            </p>
            <Button asChild className="rounded-xl h-12 px-8 font-semibold">
              <Link href="/">Explore Other Categories</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers?.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
