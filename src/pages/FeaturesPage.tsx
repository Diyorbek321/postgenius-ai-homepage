import Navbar from "@/components/Navbar";
import SceneBackground from "@/components/SceneBackground";
import { Card } from "@/components/ui/card";
import { Sparkles, Calendar, BarChart3, Image, Hash, Zap, Globe, Shield, Target } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Content Generator",
    description: "Generate engaging captions, hashtags, and post ideas instantly with our advanced AI",
    details: [
      "Smart caption generation",
      "Trending hashtag suggestions",
      "Multiple content variations",
      "Brand voice customization"
    ]
  },
  {
    icon: Calendar,
    title: "Smart Scheduler",
    description: "Auto-schedule posts at optimal times across all your social platforms",
    details: [
      "Best time to post analysis",
      "Cross-platform scheduling",
      "Bulk upload support",
      "Calendar view management"
    ]
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track performance with detailed insights and engagement metrics",
    details: [
      "Real-time engagement tracking",
      "Audience growth analytics",
      "Post performance reports",
      "Competitor analysis"
    ]
  },
  {
    icon: Image,
    title: "AI Image Generation",
    description: "Create stunning visuals for your posts with AI-powered image generation",
    details: [
      "Custom image creation",
      "Style customization",
      "Brand template library",
      "Image editing tools"
    ]
  },
  {
    icon: Hash,
    title: "Hashtag Optimizer",
    description: "Discover trending hashtags and optimize your reach automatically",
    details: [
      "Trending hashtag discovery",
      "Hashtag performance tracking",
      "Custom hashtag sets",
      "Competition analysis"
    ]
  },
  {
    icon: Zap,
    title: "Auto-Posting",
    description: "Set it and forget it - posts go live automatically at scheduled times",
    details: [
      "Reliable auto-posting",
      "Multi-account support",
      "Post queue management",
      "Failure notifications"
    ]
  },
  {
    icon: Globe,
    title: "Multi-Platform",
    description: "Manage Instagram, Telegram, and Facebook from one unified dashboard",
    details: [
      "Single dashboard control",
      "Platform-specific optimization",
      "Cross-posting support",
      "Account switching"
    ]
  },
  {
    icon: Shield,
    title: "Brand Safety",
    description: "AI content filtering ensures your brand voice stays consistent and safe",
    details: [
      "Content moderation",
      "Brand guideline enforcement",
      "Tone consistency checks",
      "Approval workflows"
    ]
  },
  {
    icon: Target,
    title: "Audience Targeting",
    description: "Reach the right audience with AI-powered targeting recommendations",
    details: [
      "Audience insights",
      "Demographic analysis",
      "Content recommendations",
      "Engagement predictions"
    ]
  }
];

const FeaturesPage = () => {
  return (
    <main className="min-h-screen relative">
      <SceneBackground />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-primary opacity-20 rounded-full blur-3xl animate-float" />
        
        <div className="container mx-auto max-w-5xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Powerful Features for{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Modern Creators
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to automate, optimize, and grow your social media presence with AI
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow space-y-4 animate-fade-in group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
                
                <ul className="space-y-2 pt-2">
                  {feature.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">✓</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to unlock all features?
          </h2>
          <p className="text-xl text-muted-foreground">
            Start your free trial today and experience the power of AI automation
          </p>
        </div>
      </section>
    </main>
  );
};

export default FeaturesPage;
