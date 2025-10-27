import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-primary opacity-10 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <Card className="p-12 md:p-16 text-center space-y-8 bg-card/30 backdrop-blur-xl border-border/50 shadow-glow-secondary animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Ready to Let AI Handle Your{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Social Media?
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of creators who are already saving time and growing their audience with PostGenius AI
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button variant="hero" size="lg" className="text-lg">
              Get Started Free
              <Sparkles className="w-5 h-5" />
            </Button>
            <Button variant="outline-glow" size="lg" className="text-lg">
              Schedule a Demo
            </Button>
          </div>
          
          <div className="text-sm text-muted-foreground">
            No credit card required • 14-day free trial • Cancel anytime
          </div>
        </Card>
      </div>
    </section>
  );
};

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <div className={className}>{children}</div>;
};

export default CTA;
