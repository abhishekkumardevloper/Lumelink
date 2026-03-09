import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    desc: "Perfect for getting started",
    icon: Star,
    features: [
      "Basic creator profile",
      "Up to 10 portfolio items",
      "Appear in search results",
      "Direct messaging",
      "Basic analytics",
    ],
    cta: "Get Started",
    popular: false,
    gradient: false,
  },
  {
    name: "Pro",
    price: "₹999",
    period: "/month",
    desc: "For serious creators",
    icon: Zap,
    features: [
      "Everything in Free",
      "Unlimited portfolio items",
      "Priority in search rankings",
      "Advanced analytics & insights",
      "Custom profile URL",
      "Featured badge",
      "Priority support",
    ],
    cta: "Start Pro",
    popular: true,
    gradient: true,
  },
  {
    name: "Business",
    price: "₹2,499",
    period: "/month",
    desc: "For established creators",
    icon: Sparkles,
    features: [
      "Everything in Pro",
      "Featured listing placement",
      "Dedicated account manager",
      "Team collaboration tools",
      "API access",
      "Custom branding",
      "Revenue analytics",
      "Priority verification",
    ],
    cta: "Go Business",
    popular: false,
    gradient: false,
  },
];

const Pricing = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <section className="py-16 md:py-24">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" /> Simple Pricing
            </div>
            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">Choose Your Plan</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Start free and upgrade as you grow. No hidden fees, cancel anytime.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative rounded-3xl p-8 ${
                  plan.popular
                    ? "bg-card shadow-glow-primary border-2 border-primary/20 scale-105"
                    : "bg-card shadow-card"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-primary-foreground text-xs font-bold">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <plan.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-bold">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{plan.desc}</p>
                </div>
                <div className="mb-6">
                  <span className="font-heading text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-secondary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  size="lg"
                  className={`w-full ${plan.gradient ? "gradient-primary text-primary-foreground" : ""}`}
                  variant={plan.gradient ? "default" : "outline"}
                  asChild
                >
                  <Link to="/register">{plan.cta} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-center mt-16 max-w-2xl mx-auto">
            <h3 className="font-heading text-xl font-bold mb-3">Booking Commission</h3>
            <p className="text-muted-foreground text-sm">
              Lumelink charges a small 5% commission on successful bookings. This helps us maintain the platform, support creators, and ensure quality service for all users.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Pricing;
