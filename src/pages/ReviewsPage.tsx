import Navbar from "@/components/Navbar";
import SceneBackground from "@/components/SceneBackground";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Johnson",
    role: "Digital Marketing Manager",
    company: "TechFlow Inc.",
    content: "PostGenius AI has completely transformed how we manage social media. We've seen a 300% increase in engagement and saved countless hours every week!",
    rating: 5,
    avatar: "SJ",
    date: "2 weeks ago"
  },
  {
    name: "Michael Chen",
    role: "Entrepreneur",
    company: "StartUp Hub",
    content: "The AI-generated content is incredibly accurate and creative. It's like having a full marketing team at my fingertips. Best investment I've made this year.",
    rating: 5,
    avatar: "MC",
    date: "1 month ago"
  },
  {
    name: "Emma Williams",
    role: "Influencer",
    company: "@emmawilliams",
    content: "I save 10+ hours every week with the smart scheduler. The analytics help me understand what my audience loves! Game changer for content creators.",
    rating: 5,
    avatar: "EW",
    date: "3 weeks ago"
  },
  {
    name: "David Rodriguez",
    role: "Social Media Manager",
    company: "Creative Agency",
    content: "Managing multiple client accounts has never been easier. The AI content generator produces high-quality posts that my clients love.",
    rating: 5,
    avatar: "DR",
    date: "1 week ago"
  },
  {
    name: "Lisa Park",
    role: "E-commerce Owner",
    company: "StyleStore",
    content: "Our Instagram engagement has tripled since using PostGenius AI. The automated scheduling means I can focus on growing my business.",
    rating: 5,
    avatar: "LP",
    date: "2 months ago"
  },
  {
    name: "James Anderson",
    role: "Content Creator",
    company: "YouTube & Instagram",
    content: "The hashtag optimizer alone is worth the subscription. I've discovered trending hashtags I never would have found manually.",
    rating: 5,
    avatar: "JA",
    date: "3 weeks ago"
  },
  {
    name: "Sophie Martinez",
    role: "Marketing Director",
    company: "FashionBrand Co.",
    content: "We manage 5 brands with PostGenius AI. The multi-account support and analytics dashboard make our job so much easier.",
    rating: 5,
    avatar: "SM",
    date: "1 month ago"
  },
  {
    name: "Tom Wilson",
    role: "Freelance Marketer",
    company: "Independent",
    content: "As a freelancer, this tool has allowed me to take on more clients without sacrificing quality. The ROI is incredible!",
    rating: 5,
    avatar: "TW",
    date: "2 weeks ago"
  },
  {
    name: "Rachel Green",
    role: "Fitness Influencer",
    company: "@fitwithrach",
    content: "The AI understands my brand voice perfectly. My engagement rate has gone up 250% and my followers love the consistent content.",
    rating: 5,
    avatar: "RG",
    date: "1 week ago"
  },
  {
    name: "Alex Kim",
    role: "Agency Owner",
    company: "Digital Marketing Pro",
    content: "We switched from 3 different tools to just PostGenius AI. Saves us $500/month and delivers better results. Highly recommend!",
    rating: 5,
    avatar: "AK",
    date: "3 months ago"
  },
  {
    name: "Maria Santos",
    role: "Food Blogger",
    company: "@mariascooks",
    content: "The image generation feature creates stunning visuals for my recipes. My posts have never looked better!",
    rating: 5,
    avatar: "MS",
    date: "2 weeks ago"
  },
  {
    name: "Chris Taylor",
    role: "Real Estate Agent",
    company: "Prime Properties",
    content: "Posting consistently was my biggest challenge. Now it's automated and my social media presence has boosted my property sales.",
    rating: 5,
    avatar: "CT",
    date: "1 month ago"
  }
];

const stats = [
  { number: "50K+", label: "Active Users" },
  { number: "2M+", label: "Posts Created" },
  { number: "4.9/5", label: "Average Rating" },
  { number: "98%", label: "Customer Satisfaction" }
];

const ReviewsPage = () => {
  return (
    <main className="min-h-screen relative">
      <SceneBackground />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        
        <div className="container mx-auto max-w-5xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Loved by{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Thousands
            </span>
            {" "}of Creators
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See what our users have to say about their experience with PostGenius AI
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="p-6 text-center bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card
                key={index}
                className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow space-y-4 animate-fade-in"
                style={{ animationDelay: `${(index % 9) * 0.05}s` }}
              >
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                
                {/* Review Content */}
                <p className="text-muted-foreground leading-relaxed">
                  "{review.content}"
                </p>
                
                {/* User Info */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold shadow-glow flex-shrink-0">
                    {review.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{review.name}</div>
                    <div className="text-sm text-muted-foreground truncate">{review.role}</div>
                    <div className="text-xs text-muted-foreground">{review.date}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Join thousands of satisfied users
          </h2>
          <p className="text-xl text-muted-foreground">
            Start your free trial and see why creators love PostGenius AI
          </p>
        </div>
      </section>
    </main>
  );
};

export default ReviewsPage;
