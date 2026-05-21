"use client";
import { useEffect, useRef } from "react";

const reviews = [
  {
    name: "Adaeze O.",
    initials: "AO",
    text: "Etolum is genuinely the best spot in Iju. The vibes, the drinks, the food — everything is top tier. My birthday celebration there was absolutely incredible. Staff treated us like royalty.",
    date: "May 2026",
  },
  {
    name: "Olarenwaju M.",
    initials: "OM",
    text: "I've been to many lounges across Lagos and Ogun State, but Etolum stands apart. The ambiance is sophisticated yet warm. The suya platter and signature cocktail are must-orders.",
    date: "April 2026",
  },
];

export default function Reviews() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-28" style={{ background: "var(--charcoal)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: big rating */}
          <div className="reveal text-center lg:text-left">
            <span className="text-[10px] tracking-[0.4em] uppercase" style={{ color: "var(--gold)" }}>
              Guest Reviews
            </span>
            <div
              className="display font-black mt-4 mb-2 gold-glow"
              style={{ fontSize: "clamp(5rem, 15vw, 10rem)", color: "var(--gold)", lineHeight: 1 }}
            >
              5.0
            </div>
            <div className="flex gap-1.5 justify-center lg:justify-start mb-3">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5 fill-current" style={{ color: "var(--gold)" }} viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
            </div>
            <p className="text-sm tracking-[0.1em]" style={{ color: "var(--muted)" }}>
              Perfect score · 100% Satisfaction
            </p>
          </div>

          {/* Right: review cards */}
          <div className="space-y-5">
            {reviews.map(({ name, initials, text, date }, i) => (
              <div
                key={i}
                className="reveal card-gold p-6"
                style={{ transitionDelay: `${0.15 * i}s` }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(j => (
                    <svg key={j} className="w-3.5 h-3.5 fill-current" style={{ color: "var(--gold)" }} viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
                {/* Quote */}
                <p className="serif text-base font-light leading-relaxed mb-5" style={{ color: "var(--text)" }}>
                  &ldquo;{text}&rdquo;
                </p>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: "var(--gold)", color: "#080808" }}
                  >
                    {initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium" style={{ color: "var(--text)" }}>{name}</div>
                    <div className="text-[10px] tracking-[0.15em] uppercase" style={{ color: "var(--muted)" }}>{date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
