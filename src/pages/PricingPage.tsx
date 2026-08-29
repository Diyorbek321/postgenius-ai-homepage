import Navbar from "@/components/Navbar";
import SceneBackground from "@/components/SceneBackground";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "29",
    period: "month",
    description: "Perfect for individual creators getting started",
    features: [
      "1 social account",
      "30 AI-generated posts/month",
      "Basic analytics",
      "Smart scheduling",
      "Email support",
      "Content calendar"
    ],
    cta: "Start Free Trial",
    popular: false
  },
  {
    name: "Professional",
    price: "79",
    period: "month",
    description: "For growing businesses and influencers",
    features: [
      "5 social accounts",
      "150 AI-generated posts/month",
      "Advanced analytics",
      "Smart scheduling",
      "Priority support",
      "Content calendar",
      "AI image generation",
      "Hashtag optimizer",
      "Team collaboration",
      "Custom brand voice"
    ],
    cta: "Start Free Trial",
    popular: true
  },
  {
    name: "Enterprise",
    price: "199",
    period: "month",
    description: "For agencies and large teams",
    features: [
      "Unlimited social accounts",
      "Unlimited AI-generated posts",
      "Enterprise analytics",
      "Smart scheduling",
      "Dedicated support",
      "Content calendar",
      "AI image generation",
      "Hashtag optimizer",
      "Team collaboration",
      "Custom brand voice",
      "White-label options",
      "API access",
      "Custom integrations",
      "Priority feature requests"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

const faqs = [
  {
    question: "Can I change plans later?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, PayPal, and bank transfers for Enterprise plans."
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! All plans come with a 14-day free trial. No credit card required to start."
  },
  {
    question: "Can I cancel anytime?",
    answer: "Absolutely. Cancel anytime from your account settings. No questions asked."
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 30-day money-back guarantee if you're not satisfied with PostGenius AI."
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "Your data remains accessible for 90 days after cancellation. You can export it anytime."
  }
];

const PricingPage = () => {
  return (
    <main className="min-h-screen relative">
      <SceneBackground />
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-background to-background" />
        
        <div className="container mx-auto max-w-5xl relative z-10 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Simple,{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Transparent
            </span>
            {" "}Pricing
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan for your needs. All plans include 14-day free trial.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`p-8 space-y-6 bg-card/50 backdrop-blur-sm transition-all duration-300 animate-fade-in relative ${
                  plan.popular
                    ? "border-primary/50 shadow-glow scale-105 md:scale-110"
                    : "border-border/50 hover:border-primary/30"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-primary rounded-full text-white text-sm font-medium shadow-glow">
                    Most Popular
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>

                <Button
                  variant={plan.popular ? "hero" : "outline-glow"}
                  size="lg"
                  className="w-full"
                >
                  {plan.cta}
                  {plan.popular && <Sparkles className="w-4 h-4" />}
                </Button>

                <div className="space-y-3 pt-4">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl font-bold">All plans include</h2>
          <div className="grid md:grid-cols-3 gap-6 pt-8">
            {[
              "AI Content Generation",
              "Multi-platform Support",
              "Smart Scheduling",
              "Analytics Dashboard",
              "Content Calendar",
              "Email Support"
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 justify-center text-muted-foreground animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Check className="w-5 h-5 text-primary" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="p-6 space-y-3 bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <h3 className="font-bold">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">
            Still have questions?
          </h2>
          <p className="text-xl text-muted-foreground">
            Our team is here to help you find the perfect plan
          </p>
          <Button variant="outline-glow" size="lg" className="text-lg">
            Contact Sales
          </Button>
        </div>
      </section>
    </main>
  );
};

export default PricingPage;
