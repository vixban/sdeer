import { Link, useLocation } from "wouter";
import { Home, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
            <Home className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground">
            Estate<span className="text-primary">Services</span>
          </span>
        </Link>
        
        <div className="flex items-center gap-4">
          <Link href="/" className={`text-sm font-medium transition-colors hover:text-primary ${location === '/' ? 'text-primary' : 'text-muted-foreground'}`}>
            Directory
          </Link>
          <div className="w-px h-4 bg-border" />
          <Button variant={location.startsWith('/admin') ? 'default' : 'ghost'} size="sm" asChild className="rounded-xl">
            <Link href="/admin" className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span className="hidden sm:inline">Admin Panel</span>
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
