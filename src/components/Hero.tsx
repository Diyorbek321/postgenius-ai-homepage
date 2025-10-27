import { Button } from "@/components/ui/button";
import { Sparkles, Play } from "lucide-react";
import heroImage from "@/assets/hero-ai-robot.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-primary/30 text-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">Powered by Advanced AI</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Automate Your{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Social Media
              </span>{" "}
              with AI
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl">
              Generate, schedule, and post stunning content — all in one place. 
              Let AI handle your Instagram, Telegram & Facebook while you focus on growth.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="text-lg">
                Start Free
                <Sparkles className="w-5 h-5" />
              </Button>
              <Button variant="outline-glow" size="lg" className="text-lg">
                <Play className="w-5 h-5" />
                Watch Demo
              </Button>
            </div>
            
            <div className="flex items-center gap-8 justify-center lg:justify-start text-sm">
              <div>
                <div className="font-bold text-2xl text-primary">10K+</div>
                <div className="text-muted-foreground">Active Users</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="font-bold text-2xl text-primary">1M+</div>
                <div className="text-muted-foreground">Posts Generated</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="font-bold text-2xl text-primary">99%</div>
                <div className="text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="absolute inset-0 bg-gradient-glow" />
            <img 
              src={heroImage} 
              alt="AI Robot generating social media posts"
              className="relative rounded-2xl shadow-glow animate-float w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
