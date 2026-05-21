import { Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--black)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <div className="mb-4">
              <div
                className="display text-2xl font-bold tracking-[0.1em] uppercase"
                style={{ color: "var(--gold)" }}
              >
                Etolum
              </div>
              <div className="text-[9px] tracking-[0.4em] uppercase mt-0.5" style={{ color: "var(--muted)" }}>
                Global Service
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Premium lounge &amp; bar experience in Iju, Ogun State. Where every evening becomes an experience.
            </p>
            <div className="flex gap-1 mt-5">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-3.5 h-3.5 fill-current" style={{ color: "var(--gold)" }} viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
              <span className="text-xs ml-1" style={{ color: "var(--gold)" }}>5.0</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5" style={{ color: "var(--gold)" }}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {["Home", "About", "Menu", "Events", "Gallery", "Contact"].map(link => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm transition-colors hover:text-[var(--gold)]"
                    style={{ color: "var(--muted)" }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5" style={{ color: "var(--gold)" }}>
              Services
            </h4>
            <ul className="space-y-3">
              {["Dine-In", "Drive-Through", "Delivery", "Birthday Celebrations", "Private Events", "Corporate Bookings"].map(s => (
                <li key={s} className="text-sm" style={{ color: "var(--muted)" }}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5" style={{ color: "var(--gold)" }}>
              Contact
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+2348055910556"
                className="flex items-start gap-3 text-sm transition-colors hover:text-[var(--gold)] group"
                style={{ color: "var(--muted)" }}
              >
                <Phone className="w-4 h-4 mt-0.5 group-hover:text-[var(--gold)] transition-colors flex-shrink-0" />
                0805 591 0556
              </a>
              <div className="flex items-start gap-3 text-sm" style={{ color: "var(--muted)" }}>
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--gold)" }} />
                No1 Taiye Bello St, Ishashi Road, Iju, Ifo 112104, Ogun State
              </div>
              <div className="text-sm" style={{ color: "var(--muted)" }}>
                🌙 Open Daily · Closes 11 PM
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href="https://wa.me/2348055910556"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium transition-all hover:opacity-80"
                style={{ background: "#25D366", color: "#fff" }}
              >
                WhatsApp
              </a>
              <a
                href="tel:+2348055910556"
                className="px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium transition-all hover:bg-[var(--gold)] hover:text-black"
                style={{ border: "1px solid var(--border)", color: "var(--gold)" }}
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="text-[11px] tracking-[0.1em]" style={{ color: "var(--muted)" }}>
            © {new Date().getFullYear()} ETOLUM GLOBAL SERVICE. All rights reserved.
          </p>
          <p className="text-[11px]" style={{ color: "var(--muted)" }}>
            Iju · Ogun State · Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
