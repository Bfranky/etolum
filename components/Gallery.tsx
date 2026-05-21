"use client";
import { useEffect, useRef } from "react";

const images = [
  { src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&auto=format&fit=crop&q=80", alt: "Lounge ambiance", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&auto=format&fit=crop&q=80", alt: "Premium cocktails" },
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=600&auto=format&fit=crop&q=80", alt: "Bar setup" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80", alt: "Dining area", span: "col-span-2" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80", alt: "Food presentation" },
];

export default function Gallery() {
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
    <section id="gallery" ref={ref} className="py-28" style={{ background: "var(--deep)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center mb-16">
          <div className="reveal">
            <span className="text-[10px] tracking-[0.4em] uppercase" style={{ color: "var(--gold)" }}>
              Atmosphere
            </span>
          </div>
          <h2
            className="reveal display text-5xl lg:text-6xl font-black mt-4"
            style={{ color: "var(--text)", transitionDelay: "0.1s" }}
          >
            Step Inside
          </h2>
        </div>

        {/* Mosaic grid */}
        <div className="reveal grid grid-cols-2 md:grid-cols-3 gap-3" style={{ transitionDelay: "0.2s" }}>
          {images.map(({ src, alt, span }, i) => (
            <div
              key={i}
              className={`relative overflow-hidden group ${span ?? ""}`}
              style={{ aspectRatio: span === "row-span-2" ? "auto" : span === "col-span-2" ? "16/9" : "4/3", minHeight: "200px" }}
            >
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                style={{ background: "linear-gradient(to top, rgba(8,8,8,0.8) 0%, transparent 60%)" }}
              >
                <span
                  className="text-xs tracking-[0.15em] uppercase"
                  style={{ color: "var(--gold)" }}
                >
                  {alt}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 reveal" style={{ transitionDelay: "0.4s" }}>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            Follow us for more{" "}
            <a
              href="https://wa.me/2348055910556"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--gold)]"
              style={{ color: "var(--gold)", textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              @EtolumGlobal
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
