"use client";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Events", href: "#events" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(8,8,8,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.12)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-18 md:h-20" style={{ height: "76px" }}>
          {/* Logo */}
          <a href="#home" className="flex flex-col leading-none">
            <span
              className="display text-xl font-bold tracking-[0.12em] uppercase"
              style={{ color: "var(--gold)", letterSpacing: "0.18em" }}
            >
              Etolum
            </span>
            <span
              className="text-[9px] tracking-[0.35em] uppercase"
              style={{ color: "var(--muted)" }}
            >
              Global Service
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:text-[var(--gold)]"
                style={{ color: "var(--muted)" }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+2348055910556"
              className="flex items-center gap-2 px-5 py-2.5 rounded text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 hover:bg-[var(--gold)] hover:text-black"
              style={{ border: "1px solid var(--border)", color: "var(--gold)" }}
            >
              <Phone className="w-3 h-3" />
              Reserve
            </a>
          </div>

          {/* Mobile */}
          <button
            className="md:hidden p-2"
            style={{ color: "var(--gold)" }}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(8,8,8,0.98)", borderColor: "var(--border)" }}
        >
          <div className="px-6 py-6 space-y-4">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="block text-sm tracking-[0.2em] uppercase py-2 transition-colors hover:text-[var(--gold)]"
                style={{ color: "var(--muted)", borderBottom: "1px solid rgba(201,168,76,0.06)" }}
              >
                {label}
              </a>
            ))}
            <a
              href="tel:+2348055910556"
              className="flex items-center justify-center gap-2 py-3 mt-4 text-xs tracking-[0.2em] uppercase font-medium"
              style={{ border: "1px solid var(--gold)", color: "var(--gold)", borderRadius: "2px" }}
            >
              <Phone className="w-3.5 h-3.5" /> Call to Reserve
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
