import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Digital Marketing Manager",
    content: "PostGenius AI has completely transformed how we manage social media. We've seen a 300% increase in engagement!",
    rating: 5,
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    role: "Entrepreneur",
    content: "The AI-generated content is incredibly accurate and creative. It's like having a full marketing team at my fingertips.",
    rating: 5,
    avatar: "MC",
  },
  {
    name: "Emma Williams",
    role: "Influencer",
    content: "I save 10+ hours every week with the smart scheduler. The analytics help me understand what my audience loves!",
    rating: 5,
    avatar: "EW",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6 relative">
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Thousands
            </span>{" "}
            of Creators
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our users have to say about their experience with PostGenius AI
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-8 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow space-y-4 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rating Stars */}
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              {/* Review Content */}
              <p className="text-muted-foreground leading-relaxed">
                "{testimonial.content}"
              </p>
              
              {/* User Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold shadow-glow">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
