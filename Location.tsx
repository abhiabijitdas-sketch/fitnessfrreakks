import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

export default function Location() {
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
    <section id="location" ref={sectionRef} className="py-20 sm:py-32 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-rose-500 font-semibold text-sm uppercase tracking-wider">Location</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">
            Find <span className="text-rose-500">Us</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Visit our state-of-the-art facility in the heart of Kolkata.
          </p>
        </div>

        <div
          className={`grid lg:grid-cols-2 gap-8 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          } transition-all duration-700`}
        >
          {/* Map */}
          <div className="rounded-2xl overflow-hidden border border-white/10 h-80 lg:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.0!2d88.3639!3d22.5726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JzIxLjQiTiA4OMKwMjEnNTAuMCJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Fitness Freaks Location"
            />
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Address */}
            <div className="p-6 rounded-2xl bg-zinc-800/50 border border-white/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Address</h3>
                  <p className="text-zinc-400 text-sm">
                    123 Fitness Street, Park Street Area<br />
                    Kolkata, West Bengal 700016<br />
                    India
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="p-6 rounded-2xl bg-zinc-800/50 border border-white/5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-rose-500" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Opening Hours</h3>
                  <div className="text-zinc-400 text-sm space-y-1">
                    <p>Monday - Friday: 5:00 AM - 11:00 PM</p>
                    <p>Saturday - Sunday: 6:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-zinc-800/50 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs">Phone</p>
                    <p className="text-white font-medium">+91 98765 43210</p>
                  </div>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-zinc-800/50 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs">Email</p>
                    <p className="text-white font-medium">info@fitnessfreaks.in</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}