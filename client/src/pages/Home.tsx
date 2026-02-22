import { Link } from "wouter";
import { 
  Droplets, 
  Zap, 
  Hammer, 
  Sparkles, 
  TreePine, 
  Wrench,
  Search,
  ArrowRight
} from "lucide-react";
import { Input } from "@/components/ui/input";

const CATEGORIES = [
  { name: "Plumbing", icon: Droplets, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { name: "Electrical", icon: Zap, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { name: "Carpentry", icon: Hammer, color: "text-orange-600", bg: "bg-orange-600/10", border: "border-orange-600/20" },
  { name: "Cleaning", icon: Sparkles, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  { name: "Landscaping", icon: TreePine, color: "text-green-600", bg: "bg-green-600/10", border: "border-green-600/20" },
  { name: "HVAC", icon: Zap, color: "text-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  { name: "General Repair", icon: Wrench, color: "text-slate-500", bg: "bg-slate-500/10", border: "border-slate-500/20" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Search and Categories Section */}
      <section className="relative pt-12 pb-16 overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 -z-10 bg-background">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl opacity-70 -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-3xl opacity-70 translate-y-1/3 -translate-x-1/4" />
        </div>

        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8 border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Verified Community Pros
          </div>

          <div className="relative max-w-xl mx-auto shadow-2xl shadow-primary/5 rounded-2xl mb-12">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input 
              type="text" 
              placeholder="What service do you need today?" 
              className="w-full h-16 pl-12 pr-4 rounded-2xl text-lg bg-card/80 backdrop-blur-md border-border/60 focus-visible:ring-primary/20"
              readOnly 
            />
          </div>

          {/* Categories Horizontal or Grid immediately under search */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.name} href={`/category/${encodeURIComponent(cat.name)}`}>
                  <div className="group flex flex-col items-center p-3 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl ${cat.bg} ${cat.border} border flex items-center justify-center mb-2 group-hover:scale-110 transition-transform`}>
                      <Icon className={`w-5 h-5 ${cat.color}`} />
                    </div>
                    <span className="text-xs font-medium text-foreground truncate w-full">{cat.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-12 bg-muted/30 border-t border-border/40 flex-1">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground">All Services</h2>
              <p className="text-muted-foreground mt-2">Browse vetted pros ready to help within our community.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link key={cat.name} href={`/category/${encodeURIComponent(cat.name)}`}>
                  <div className="group relative flex flex-col items-center justify-center p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    
                    <div className={`w-16 h-16 rounded-2xl ${cat.bg} ${cat.border} border flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${cat.color}`} />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground">{cat.name}</h3>
                    
                    <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      View Pros <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
