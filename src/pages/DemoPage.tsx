import Navbar from "@/components/Navbar";
import SceneBackground from "@/components/SceneBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Calendar, Image as ImageIcon, Hash, Send } from "lucide-react";
import { useState } from "react";

const DemoPage = () => {
  const [selectedPlatform, setSelectedPlatform] = useState("instagram");
  const [generatedCaption] = useState("Transform your social media strategy with AI! 🚀 PostGenius makes content creation effortless. #SocialMediaAutomation #AIMarketing #ContentCreation");

  return (
    <main className="min-h-screen relative">
      <SceneBackground />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-background to-background" />
        
        <div className="container mx-auto max-w-5xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            See{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              PostGenius AI
            </span>
            {" "}in Action
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience how our AI creates, schedules, and optimizes your social media content
          </p>
        </div>
      </section>

      {/* Interactive Demo */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Panel */}
            <Card className="p-8 space-y-6 bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary" />
                  Content Creator
                </h3>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Topic or Keywords</label>
                  <input
                    type="text"
                    placeholder="e.g., AI social media automation"
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors"
                    defaultValue="AI social media automation"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Platform</label>
                  <div className="flex gap-2">
                    {["instagram", "facebook", "telegram"].map((platform) => (
                      <Button
                        key={platform}
                        variant={selectedPlatform === platform ? "hero" : "outline"}
                        onClick={() => setSelectedPlatform(platform)}
                        className="flex-1 capitalize"
                      >
                        {platform}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Tone</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary outline-none transition-colors">
                    <option>Professional</option>
                    <option>Casual</option>
                    <option>Enthusiastic</option>
                    <option>Informative</option>
                  </select>
                </div>

                <Button variant="hero" size="lg" className="w-full">
                  <Sparkles className="w-5 h-5" />
                  Generate Content
                </Button>
              </div>
            </Card>

            {/* Output Preview */}
            <Card className="p-8 space-y-6 bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <h3 className="text-2xl font-bold">Generated Post</h3>
              
              {/* Mock Post Preview */}
              <div className="space-y-4">
                <div className="aspect-square rounded-lg bg-gradient-primary/20 flex items-center justify-center border border-border/50">
                  <ImageIcon className="w-16 h-16 text-primary/50" />
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <Hash className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <p className="text-sm leading-relaxed">{generatedCaption}</p>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Scheduled for: Tomorrow, 10:00 AM</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button variant="outline-glow" className="flex-1">
                    <Calendar className="w-4 h-4" />
                    Schedule
                  </Button>
                  <Button variant="hero" className="flex-1">
                    <Send className="w-4 h-4" />
                    Post Now
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-12">
            More Than Just Content Creation
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: "Smart Scheduling",
                description: "AI determines the best times to post for maximum engagement"
              },
              {
                icon: ImageIcon,
                title: "Visual Generation",
                description: "Create eye-catching images that match your brand"
              },
              {
                icon: Sparkles,
                title: "Content Variations",
                description: "Generate multiple versions and pick your favorite"
              }
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-6 text-center space-y-4 bg-card/30 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to try it yourself?
          </h2>
          <p className="text-xl text-muted-foreground">
            Start creating amazing content in minutes
          </p>
          <Button variant="hero" size="lg" className="text-lg">
            Start Free Trial
            <Sparkles className="w-5 h-5" />
          </Button>
        </div>
      </section>
    </main>
  );
};

export default DemoPage;
