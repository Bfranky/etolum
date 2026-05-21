"use client";
import { useState, useEffect, useRef } from "react";

type MenuItem = { name: string; desc: string; price: string; tag?: string };
type MenuSection = { label: string; icon: string; items: MenuItem[] };

const menu: Record<string, MenuSection> = {
  drinks: {
    label: "Drinks",
    icon: "🥃",
    items: [
      { name: "Signature Etolum Cocktail", desc: "Our house blend — smooth, bold, unforgettable", price: "₦2,500", tag: "Signature" },
      { name: "Classic Mojito", desc: "Fresh mint, lime, white rum, soda", price: "₦2,000" },
      { name: "Whiskey on the Rocks", desc: "Premium blend, served with hand-chipped ice", price: "₦3,500" },
      { name: "Chapman Special", desc: "Tropical fruit punch, Angostura bitters", price: "₦1,500" },
      { name: "Premium Lager", desc: "Cold, crisp, perfectly poured", price: "₦800" },
      { name: "Fresh Fruit Juice", desc: "Watermelon · Pineapple · Orange", price: "₦1,200" },
    ],
  },
  food: {
    label: "Kitchen",
    icon: "🍽️",
    items: [
      { name: "Pepper Soup", desc: "Fresh fish or assorted meats, fiery Lagos spice blend", price: "₦3,500", tag: "Popular" },
      { name: "Suya Platter", desc: "Premium grilled beef, spice rub, onions & tomatoes", price: "₦4,000" },
      { name: "Nkwobi", desc: "Slow-cooked cow foot, palm kernel sauce, utazi leaves", price: "₦4,500" },
      { name: "Fried Rice & Chicken", desc: "House special fried rice, crispy chicken quarter", price: "₦3,000" },
      { name: "Asun", desc: "Peppered smoked goat meat, sweet peppers", price: "₦3,800", tag: "Chef's Pick" },
      { name: "Grilled Tilapia", desc: "Whole fish, herb marinade, plantain & sauce", price: "₦5,000" },
    ],
  },
  bites: {
    label: "Bites",
    icon: "🌮",
    items: [
      { name: "Spring Rolls", desc: "Crispy fried, mixed vegetables, dipping sauce", price: "₦1,500" },
      { name: "Peppered Snails", desc: "Garden snails, tomato base, fragrant herbs", price: "₦2,500" },
      { name: "Kelewele Bites", desc: "Spiced fried plantain, coconut dip", price: "₦1,200" },
      { name: "Puff Puff & Sauce", desc: "Golden fried dough, sweet chilli sauce", price: "₦800" },
      { name: "Chicken Wings", desc: "6 pcs, smoky BBQ or hot pepper glaze", price: "₦2,200" },
      { name: "Croaker Fish Bites", desc: "Crispy battered, tartare sauce", price: "₦2,800" },
    ],
  },
};

export default function Menu() {
  const [active, setActive] = useState<"drinks" | "food" | "bites">("drinks");
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const current = menu[active];

  return (
    <section id="menu" ref={ref} className="py-28" style={{ background: "var(--deep)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal">
            <span className="text-[10px] tracking-[0.4em] uppercase" style={{ color: "var(--gold)" }}>
              What We Serve
            </span>
          </div>
          <h2
            className="reveal display text-5xl lg:text-6xl font-black mt-4 mb-4"
            style={{ color: "var(--text)", transitionDelay: "0.1s" }}
          >
            The Menu
          </h2>
          <div className="reveal flex justify-center" style={{ transitionDelay: "0.2s" }}>
            <div className="gold-line" />
          </div>
        </div>

        {/* Tabs */}
        <div className="reveal flex justify-center mb-12" style={{ transitionDelay: "0.3s" }}>
          <div
            className="flex gap-0 p-0.5"
            style={{ border: "1px solid var(--border)", background: "var(--card)" }}
          >
            {(Object.keys(menu) as Array<"drinks" | "food" | "bites">).map((key) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className="flex items-center gap-2 px-8 py-3 text-xs tracking-[0.2em] uppercase font-medium transition-all duration-300"
                style={{
                  background: active === key ? "var(--gold)" : "transparent",
                  color: active === key ? "#080808" : "var(--muted)",
                }}
              >
                <span>{menu[key].icon}</span>
                {menu[key].label}
              </button>
            ))}
          </div>
        </div>

        {/* Items grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {current.items.map(({ name, desc, price, tag }, i) => (
            <div
              key={name}
              className="reveal card-gold p-6 relative group"
              style={{ transitionDelay: `${0.1 * i}s` }}
            >
              {tag && (
                <span
                  className="absolute top-4 right-4 text-[9px] tracking-[0.25em] uppercase px-2.5 py-1"
                  style={{ background: "var(--gold)", color: "#080808", fontWeight: 600 }}
                >
                  {tag}
                </span>
              )}
              <h3
                className="display font-semibold text-lg mb-2 group-hover:text-[var(--gold)] transition-colors"
                style={{ color: "var(--text)" }}
              >
                {name}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>{desc}</p>
              <div
                className="display font-bold text-lg"
                style={{ color: "var(--gold)" }}
              >
                {price}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal" style={{ transitionDelay: "0.5s" }}>
          <a
            href="https://wa.me/2348055910556?text=Hello%20Etolum!%20I%27d%20like%20to%20see%20the%20full%20menu%20or%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 text-xs tracking-[0.25em] uppercase font-medium transition-all duration-300 hover:bg-[var(--gold)] hover:text-black"
            style={{ border: "1px solid var(--border)", color: "var(--text)" }}
          >
            View Full Menu on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
