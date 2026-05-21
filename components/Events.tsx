"use client";
import { useEffect, useRef } from "react";

const packages = [
  {
    name: "Intimate",
    guests: "Up to 20 guests",
    price: "From ₦50,000",
    features: ["Reserved section", "Welcome drinks", "Birthday cake", "Dedicated waiter", "Music request"],
    highlight: false,
  },
  {
    name: "Grand",
    guests: "Up to 60 guests",
    price: "From ₦150,000",
    features: ["Full private area", "3-course meal", "Premium drinks package", "DJ & sound system", "Decoration package", "Photography slot"],
    highlight: true,
  },
  {
    name: "Royal",
    guests: "Up to 120 guests",
    price: "Custom Quote",
    features: ["Full venue buyout", "Custom menu", "Open bar", "Live band option", "Full décor", "Event coordinator", "Photo booth"],
    highlight: false,
  },
];

export default function Events() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="events" ref={ref} className="py-28 relative overflow-hidden" style={{ background: "var(--charcoal)" }}>
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&auto=format&fit=crop&q=60"
          alt=""
          className="w-full h-full object-cover opacity-5"
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(201,168,76,0.04) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal">
            <span className="text-[10px] tracking-[0.4em] uppercase" style={{ color: "var(--gold)" }}>
              Celebrations
            </span>
          </div>
          <h2
            className="reveal display text-5xl lg:text-6xl font-black mt-4 mb-4"
            style={{ color: "var(--text)", transitionDelay: "0.1s" }}
          >
            Make It{" "}
            <span className="italic font-light" style={{ color: "var(--gold)" }}>
              Memorable
            </span>
          </h2>
          <p
            className="reveal serif text-lg font-light max-w-xl mx-auto"
            style={{ color: "var(--muted)", transitionDelay: "0.2s" }}
          >
            Birthday celebrations, private dinners, corporate events — we transform occasions into lasting memories.
          </p>
        </div>

        {/* Event highlight banner */}
        <div
          className="reveal flex flex-col sm:flex-row items-center justify-between gap-6 p-6 mb-16 card-gold"
          style={{ transitionDelay: "0.2s" }}
        >
          <div className="flex items-center gap-4">
            <span className="text-4xl flicker">🎂</span>
            <div>
              <div
                className="display text-xl font-bold"
                style={{ color: "var(--gold)" }}
              >
                Birthday Celebrations
              </div>
              <div className="text-sm" style={{ color: "var(--muted)" }}>
                Special packages available · Personalized experiences
              </div>
            </div>
          </div>
          <a
            href="https://wa.me/2348055910556?text=Hello%20Etolum!%20I%27d%20like%20to%20book%20a%20birthday%20celebration."
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300 hover:opacity-80 flex-shrink-0"
            style={{ background: "var(--gold)", color: "#080808" }}
          >
            Book Now
          </a>
        </div>

        {/* Packages */}
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map(({ name, guests, price, features, highlight }, i) => (
            <div
              key={name}
              className="reveal relative flex flex-col p-8"
              style={{
                transitionDelay: `${0.15 * i}s`,
                background: highlight ? "var(--gold)" : "var(--card)",
                border: highlight ? "none" : "1px solid var(--border)",
              }}
            >
              {highlight && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] tracking-[0.3em] uppercase px-4 py-1.5 font-bold"
                  style={{ background: "#080808", color: "var(--gold)" }}
                >
                  Most Popular
                </div>
              )}

              <div
                className="text-[10px] tracking-[0.3em] uppercase mb-3"
                style={{ color: highlight ? "rgba(8,8,8,0.5)" : "var(--muted)" }}
              >
                Package
              </div>
              <h3
                className="display text-3xl font-black mb-1"
                style={{ color: highlight ? "#080808" : "var(--text)" }}
              >
                {name}
              </h3>
              <div
                className="text-sm mb-4"
                style={{ color: highlight ? "rgba(8,8,8,0.6)" : "var(--muted)" }}
              >
                {guests}
              </div>

              <div
                className="display text-2xl font-bold mb-6 pb-6"
                style={{
                  color: highlight ? "#080808" : "var(--gold)",
                  borderBottom: `1px solid ${highlight ? "rgba(8,8,8,0.15)" : "var(--border)"}`,
                }}
              >
                {price}
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {features.map(f => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-sm"
                    style={{ color: highlight ? "rgba(8,8,8,0.7)" : "var(--muted)" }}
                  >
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px]"
                      style={{ background: highlight ? "rgba(8,8,8,0.12)" : "var(--border)" }}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/2348055910556?text=Hello%20Etolum!%20I%27d%20like%20to%20enquire%20about%20event%20packages."
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center py-3.5 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300"
                style={{
                  background: highlight ? "#080808" : "transparent",
                  color: highlight ? "var(--gold)" : "var(--text)",
                  border: highlight ? "none" : "1px solid var(--border)",
                }}
              >
                Enquire Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
