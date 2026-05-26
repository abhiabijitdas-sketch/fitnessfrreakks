import { useEffect, useRef, useState } from "react";
import { Users } from "lucide-react";

const trainers = [
  {
    name: "Arjun Sharma",
    role: "Strength Coach",
    image: "https://images.unsplash.com/photo-1567013127542-490d75785051?w=400&q=80",
  },
  {
    name: "Priya Das",
    role: "HIIT Specialist",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80",
  },
  {
    name: "Rahul Verma",
    role: "CrossFit Trainer",
    image: "https://images.unsplash.com/photo-1571019614242-c76057605689?w=400&q=80",
  },
  {
    name: "Ananya Roy",
    role: "Yoga Instructor",
    image: "https://images.unsplash.com/photo-1518611012118-696041f29684?w=400&q=80",
  },
];

export default function Trainers() {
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
    <section id="trainers" ref={sectionRef} className="py-20 sm:py-32 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Our Team</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">
            Expert <span className="text-rose-500">Trainers</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Train with the best. Our certified trainers bring years of experience and passion to every session.
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.name}
              className={`group relative overflow-hidden rounded-2xl bg-zinc-800/50 border border-white/5 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-bold text-white">{trainer.name}</h3>
                <p className="text-rose-400 text-sm mb-3">{trainer.role}</p>
                
                {/* Social Links */}
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-500 transition-colors">
                    <Users size={16} className="text-white" />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-rose-500 transition-colors">
                    <Users size={16} className="text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}