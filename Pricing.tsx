import { useEffect, useRef, useState } from "react";
import { Check, Star } from "lucide-react";

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

const plans = [
  {
    name: "Basic",
    price: "₹999",
    period: "/month",
    description: "Perfect for beginners starting their fitness journey.",
    features: [
      "Access to gym floor",
      "Basic equipment usage",
      "Locker room access",
      "2 personal training sessions",
    ],
    popular: false,
  },
  {
    name: "Pro",
    price: "₹1,999",
    period: "/month",
    description: "For dedicated fitness enthusiasts seeking results.",
    features: [
      "Full gym access 24/7",
      "All equipment included",
      "Group classes included",
      "8 personal training sessions",
      "Nutrition consultation",
      "Free merchandise",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "₹3,999",
    period: "/month",
    description: "The ultimate fitness experience for serious athletes.",
    features: [
      "Everything in Pro",
      "Unlimited personal training",
      "Custom workout plans",
      "Priority booking",
      "VIP lounge access",
      "Monthly body composition analysis",
      "Exclusive workshops",
    ],
    popular: false,
  },
];

export default function Pricing({ onSelectPlan }: PricingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" ref={sectionRef} className="py-20 sm:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Pricing</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">
            Choose Your <span className="text-rose-500">Plan</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Flexible membership options designed to fit your lifestyle and goals.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl border transition-all duration-500 ${
                plan.popular
                  ? "bg-gradient-to-b from-rose-500/10 to-zinc-900/50 border-rose-500/50 scale-105 shadow-xl shadow-rose-500/10"
                  : "bg-zinc-900/50 border-white/5 hover:border-white/20"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full flex items-center gap-1">
                  <Star size={14} className="text-white fill-white" />
                  <span className="text-white text-xs font-bold">MOST POPULAR</span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-zinc-500 text-sm mb-4">{plan.description}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-zinc-500">{plan.period}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} className="text-rose-500" />
                    </div>
                    <span className="text-zinc-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => onSelectPlan(plan.name)}
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:shadow-lg hover:shadow-rose-500/30"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                Join Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}