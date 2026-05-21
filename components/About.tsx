"use client";
import { useEffect, useRef } from "react";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-28" style={{ background: "var(--charcoal)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Image side */}
          <div className="reveal relative">
            <div className="relative aspect-[4/5] overflow-hidden" style={{ borderRadius: "2px" }}>
              <img
                src="https://images.unsplash.com/photo-1574096079513-d8259312b785?w=800&auto=format&fit=crop&q=80"
                alt="Etolum Lounge Interior"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to top, rgba(8,8,8,0.6) 0%, transparent 60%)" }}
              />
            </div>
            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -right-4 p-6 card-gold"
              style={{ minWidth: "180px" }}
            >
              <div
                className="display text-5xl font-black"
                style={{ color: "var(--gold)", letterSpacing: "-0.02em" }}
              >
                5.0
              </div>
              <div className="flex gap-0.5 mt-1 mb-1">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="w-3 h-3 fill-current" style={{ color: "var(--gold)" }} viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                ))}
              </div>
              <div className="text-xs tracking-[0.15em] uppercase" style={{ color: "var(--muted)" }}>
                Perfect Rating
              </div>
            </div>
          </div>

          {/* Text side */}
          <div>
            <div className="reveal" style={{ transitionDelay: "0.1s" }}>
              <span
                className="text-[10px] tracking-[0.4em] uppercase"
                style={{ color: "var(--gold)" }}
              >
                Our Story
              </span>
            </div>

            <h2
              className="reveal display text-5xl lg:text-6xl font-black mt-4 mb-6 leading-tight"
              style={{ color: "var(--text)", transitionDelay: "0.2s" }}
            >
              More Than a Bar.<br />
              <span className="italic font-light" style={{ color: "var(--gold)" }}>
                An Experience.
              </span>
            </h2>

            <div className="gold-line reveal mb-6" style={{ transitionDelay: "0.3s" }} />

            <div className="space-y-5 reveal" style={{ transitionDelay: "0.4s" }}>
              <p className="serif text-lg font-light leading-relaxed" style={{ color: "var(--muted)" }}>
                ETOLUM GLOBAL SERVICE is Iju&apos;s premier lounge bar — a sanctuary where the stresses of
                the day melt away and extraordinary evenings begin. Nestled on Taiye Bello Street along
                Ishashi Road, we&apos;ve crafted a space that blends warmth, elegance, and Lagos energy.
              </p>
              <p className="serif text-lg font-light leading-relaxed" style={{ color: "var(--muted)" }}>
                Whether you&apos;re celebrating a birthday, hosting a private gathering, or simply unwinding
                after a long week — our team ensures every visit is unforgettable. From handcrafted
                cocktails to a full kitchen menu, we deliver excellence in every detail.
              </p>
            </div>

            {/* Stats */}
            <div
              className="reveal grid grid-cols-3 gap-6 mt-10 pt-8"
              style={{ borderTop: "1px solid var(--border)", transitionDelay: "0.5s" }}
            >
              {[
                { val: "11PM", label: "Closing Time" },
                { val: "3in1", label: "Dine · Drive · Deliver" },
                { val: "5★", label: "Rated Perfect" },
              ].map(({ val, label }) => (
                <div key={val}>
                  <div
                    className="display text-2xl font-bold mb-1"
                    style={{ color: "var(--gold)" }}
                  >
                    {val}
                  </div>
                  <div className="text-[10px] tracking-[0.2em] uppercase" style={{ color: "var(--muted)" }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
