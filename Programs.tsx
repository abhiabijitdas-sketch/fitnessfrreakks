import { useEffect, useRef, useState } from "react";
import { Dumbbell, Heart, Zap, Users } from "lucide-react";

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    description: "Build muscle mass and increase your overall strength with our comprehensive weight training programs.",
    intensity: "High",
    duration: "60 min",
  },
  {
    icon: Heart,
    title: "Cardio Blast",
    description: "Boost your endurance and burn calories with our high-intensity cardio sessions.",
    intensity: "Medium",
    duration: "45 min",
  },
  {
    icon: Zap,
    title: "HIIT Workouts",
    description: "Maximum results in minimum time with our intense interval training sessions.",
    intensity: "Extreme",
    duration: "30 min",
  },
  {
    icon: Users,
    title: "Group Classes",
    description: "Stay motivated with our energetic group fitness classes led by expert instructors.",
    intensity: "Variable",
    duration: "50 min",
  },
];

export default function Programs() {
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
    <section id="programs" ref={sectionRef} className="py-20 sm:py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Our Programs</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">
            Train Like a <span className="text-rose-500">Champion</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Discover our range of expertly designed fitness programs tailored to help you achieve your goals.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className={`group relative p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-rose-500/50 transition-all duration-500 hover:shadow-xl hover:shadow-rose-500/10 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <program.icon className="w-7 h-7 text-rose-500" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-2">{program.title}</h3>
              <p className="text-zinc-400 text-sm mb-4">{program.description}</p>

              {/* Meta */}
              <div className="flex items-center gap-4 text-xs">
                <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 font-medium">
                  {program.intensity}
                </span>
                <span className="text-zinc-500">{program.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}