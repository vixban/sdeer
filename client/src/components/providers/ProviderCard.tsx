import { Phone, CheckCircle2, User, Star, Briefcase } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ProviderResponse } from "@shared/routes";

interface ProviderCardProps {
  provider: ProviderResponse;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden hover-elevate transition-all duration-300 border-border/60 bg-card shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      <CardContent className="flex-1 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                {provider.name}
                {provider.isVerified && (
                  <CheckCircle2 className="w-5 h-5 text-green-500 fill-green-500/10" />
                )}
              </h3>
              <div className="flex items-center gap-1.5 mt-1 text-muted-foreground text-sm font-medium">
                <Briefcase className="w-3.5 h-3.5" />
                {provider.specialty}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
            {provider.description || "Trusted local service provider in our community network."}
          </p>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {provider.isVerified && (
            <Badge variant="secondary" className="bg-green-500/10 text-green-700 hover:bg-green-500/20 border-green-500/20 rounded-lg">
              Community Verified
            </Badge>
          )}
          <Badge variant="outline" className="rounded-lg text-muted-foreground border-border/60">
            <Star className="w-3 h-3 mr-1 text-amber-500 fill-amber-500" /> Top Rated
          </Badge>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full rounded-xl bg-gradient-primary hover:opacity-90 shadow-lg shadow-primary/25 h-12 text-base font-semibold transition-all duration-300"
          asChild
        >
          <a href={`tel:${provider.contactNumber}`}>
            <Phone className="w-4 h-4 mr-2" />
            Call Now
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
