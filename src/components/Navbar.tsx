import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto max-w-7xl flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold">PostGenius AI</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          <Link to="/features" className="text-muted-foreground hover:text-foreground transition-colors">
            Features
          </Link>
          <Link to="/demo" className="text-muted-foreground hover:text-foreground transition-colors">
            Demo
          </Link>
          <Link to="/reviews" className="text-muted-foreground hover:text-foreground transition-colors">
            Reviews
          </Link>
          <Link to="/pricing" className="text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost">Sign In</Button>
          <Button variant="hero">
            Start Free
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
