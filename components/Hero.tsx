"use client";
import { useEffect, useState } from "react";
import { Star, ChevronDown } from "lucide-react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setLoaded(true);
    const update = () => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes().toString().padStart(2, "0");
      const ampm = h >= 12 ? "PM" : "AM";
      const h12 = h % 12 || 12;
      setTime(`${h12}:${m} ${ampm}`);
    };
    update();
    const t = setInterval(update, 60000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: "var(--deep)" }}
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1800&auto=format&fit=crop&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,8,8,0.5) 0%, rgba(8,8,8,0.2) 40%, rgba(8,8,8,0.8) 80%, rgba(8,8,8,1) 100%)",
          }}
        />
      </div>

      {/* Ambient glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-20">
        <div className="max-w-3xl">

          {/* Rating badge */}
          <div
            className={`inline-flex items-center gap-2 mb-8 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "0.1s" }}
          >
            <div
              className="flex items-center gap-2 px-4 py-2 text-xs tracking-[0.2em] uppercase"
              style={{ border: "1px solid var(--border)", color: "var(--gold)" }}
            >
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
              <span>5.0 · Perfect Rating</span>
            </div>
          </div>

          {/* Main heading */}
          <div
            className={`transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "0.25s" }}
          >
            <h1
              className="display font-black leading-none mb-3"
              style={{
                fontSize: "clamp(3.5rem, 10vw, 8rem)",
                color: "var(--text)",
                letterSpacing: "-0.02em",
              }}
            >
              ETOLUM
            </h1>
            <h2
              className="display font-light italic leading-none mb-8"
              style={{
                fontSize: "clamp(2rem, 6vw, 5rem)",
                color: "var(--gold)",
                letterSpacing: "0.05em",
              }}
            >
              Global Service
            </h2>
          </div>

          {/* Tagline */}
          <div
            className={`transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "0.4s" }}
          >
            <div className="gold-line mb-6" />
            <p
              className="serif text-xl font-light leading-relaxed mb-10"
              style={{ color: "var(--muted)", maxWidth: "480px", letterSpacing: "0.02em" }}
            >
              Where every evening becomes an experience.
              Premium lounge &amp; bar in the heart of Iju, Ogun State.
            </p>
          </div>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-1000 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "0.55s" }}
          >
            <a
              href="https://wa.me/2348055910556?text=Hello%20Etolum!%20I%27d%20like%20to%20make%20a%20reservation."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: "var(--gold)",
                color: "#080808",
              }}
            >
              Reserve a Table
            </a>
            <a
              href="#menu"
              className="px-8 py-4 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300 hover:bg-white/5"
              style={{ border: "1px solid var(--border)", color: "var(--text)" }}
            >
              View Menu
            </a>
          </div>

          {/* Meta */}
          <div
            className={`flex flex-wrap items-center gap-6 mt-12 transition-all duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: "0.7s" }}
          >
            {[
              { label: "Dine-In", icon: "🍽️" },
              { label: "Drive-Through", icon: "🚗" },
              { label: "Delivery", icon: "📦" },
              { label: "Open Until 11 PM", icon: "🌙" },
            ].map(({ label, icon }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase"
                style={{ color: "var(--muted)" }}
              >
                <span>{icon}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live time */}
      {time && (
        <div
          className="absolute top-24 right-8 hidden lg:flex flex-col items-end"
          style={{ color: "var(--muted)" }}
        >
          <span className="display text-4xl font-light" style={{ color: "var(--gold)", letterSpacing: "-0.02em" }}>{time}</span>
          <span className="text-[9px] tracking-[0.3em] uppercase mt-1">Lagos, Nigeria</span>
        </div>
      )}

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-5 h-5" style={{ color: "var(--gold-dim)" }} />
      </div>
    </section>
  );
}
