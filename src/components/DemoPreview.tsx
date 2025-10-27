import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Instagram, Send, Facebook } from "lucide-react";

const DemoPreview = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/30">
            See It In Action
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            From Idea to{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Published Post
            </span>{" "}
            in Seconds
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Watch how PostGenius AI transforms your content ideas into stunning social media posts
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            {/* Demo Interface */}
            <div className="space-y-6">
              {/* Input Section */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-muted-foreground">Your Topic</label>
                <div className="p-4 bg-muted/50 rounded-lg border border-border/50">
                  <p className="text-foreground">"Tips for productivity while working from home"</p>
                </div>
              </div>
              
              {/* AI Processing Indicator */}
              <div className="flex items-center gap-3 py-4">
                <div className="w-2 h-2 bg-primary rounded-full animate-glow-pulse" />
                <span className="text-sm text-muted-foreground">AI is crafting your perfect post...</span>
              </div>
              
              {/* Generated Post Preview */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Post Content */}
                <div className="space-y-4">
                  <div className="space-y-3">
                    <label className="text-sm font-medium text-muted-foreground">Generated Caption</label>
                    <div className="p-4 bg-background/80 rounded-lg border border-primary/30 space-y-3">
                      <p className="text-sm leading-relaxed">
                        🏡✨ Master Your WFH Game! ✨🏡
                        
                        Working from home? Here are 5 game-changing tips to skyrocket your productivity:
                        
                        ⚡ Create a dedicated workspace
                        📅 Stick to a routine
                        🎯 Set clear boundaries
                        💪 Take regular breaks
                        🌟 Stay connected with your team
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                        <Badge variant="secondary" className="text-xs">#ProductivityTips</Badge>
                        <Badge variant="secondary" className="text-xs">#WorkFromHome</Badge>
                        <Badge variant="secondary" className="text-xs">#RemoteWork</Badge>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Image Preview */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-muted-foreground">Generated Visual</label>
                  <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg border border-primary/30 flex items-center justify-center">
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 mx-auto bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
                        <span className="text-2xl">🚀</span>
                      </div>
                      <div className="text-lg font-bold">WFH Productivity</div>
                      <div className="text-sm text-muted-foreground">AI-Generated Image</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Platform Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-muted-foreground">Post To</label>
                <div className="flex gap-3">
                  <button className="flex-1 p-4 bg-gradient-to-br from-pink-500/10 to-purple-500/10 border-2 border-pink-500/50 rounded-lg hover:border-pink-500 transition-all duration-300 group">
                    <Instagram className="w-6 h-6 mx-auto mb-2 text-pink-500 group-hover:scale-110 transition-transform" />
                    <div className="text-sm font-medium">Instagram</div>
                  </button>
                  <button className="flex-1 p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-2 border-blue-500/50 rounded-lg hover:border-blue-500 transition-all duration-300 group">
                    <Send className="w-6 h-6 mx-auto mb-2 text-blue-500 group-hover:scale-110 transition-transform" />
                    <div className="text-sm font-medium">Telegram</div>
                  </button>
                  <button className="flex-1 p-4 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border-2 border-blue-600/50 rounded-lg hover:border-blue-600 transition-all duration-300 group">
                    <Facebook className="w-6 h-6 mx-auto mb-2 text-blue-600 group-hover:scale-110 transition-transform" />
                    <div className="text-sm font-medium">Facebook</div>
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DemoPreview;
