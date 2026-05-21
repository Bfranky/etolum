"use client";
import { useEffect, useRef, useState } from "react";
import { Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="py-28" style={{ background: "var(--deep)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center mb-16">
          <div className="reveal">
            <span className="text-[10px] tracking-[0.4em] uppercase" style={{ color: "var(--gold)" }}>
              Find Us
            </span>
          </div>
          <h2
            className="reveal display text-5xl lg:text-6xl font-black mt-4"
            style={{ color: "var(--text)", transitionDelay: "0.1s" }}
          >
            Come Visit
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* Info + Map — 2 cols */}
          <div className="lg:col-span-2 space-y-6">

            {[
              {
                icon: <MapPin className="w-4 h-4" />,
                label: "Address",
                value: "No1 Taiye Bello St, Ishashi Road, Iju, Ifo 112104, Ogun State",
                link: "https://maps.google.com/?q=No1+Taiye+Bello+St+Ishashi+Road+Iju+Ogun+State",
              },
              {
                icon: <Phone className="w-4 h-4" />,
                label: "Phone",
                value: "0805 591 0556",
                link: "tel:+2348055910556",
              },
              {
                icon: <Clock className="w-4 h-4" />,
                label: "Hours",
                value: "Open Daily · Closes 11:00 PM",
                link: null,
              },
            ].map(({ icon, label, value, link }, i) => (
              <div
                key={i}
                className="reveal card-gold p-5 flex items-start gap-4"
                style={{ transitionDelay: `${0.1 * i}s` }}
              >
                <div
                  className="w-9 h-9 flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--gold)", color: "#080808" }}
                >
                  {icon}
                </div>
                <div>
                  <div className="text-[9px] tracking-[0.3em] uppercase mb-1" style={{ color: "var(--muted)" }}>
                    {label}
                  </div>
                  {link ? (
                    <a
                      href={link}
                      target={link.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm font-medium transition-colors hover:text-[var(--gold)]"
                      style={{ color: "var(--text)" }}
                    >
                      {value}
                    </a>
                  ) : (
                    <div className="text-sm font-medium" style={{ color: "var(--text)" }}>{value}</div>
                  )}
                </div>
              </div>
            ))}

            {/* Map embed */}
            <div className="reveal overflow-hidden" style={{ transitionDelay: "0.3s", border: "1px solid var(--border)" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963!2d3.2777!3d6.6278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sIju%2C+Ogun+State!5e0!3m2!1sen!2sng!4v1620000000000"
                width="100%"
                height="200"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Etolum Global Location"
              />
            </div>

            <a
              href="https://maps.google.com/?q=No1+Taiye+Bello+St+Ishashi+Road+Iju+Ogun+State"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal flex items-center justify-center gap-2 py-3.5 text-xs tracking-[0.2em] uppercase font-medium transition-all hover:bg-[var(--gold)] hover:text-black"
              style={{ border: "1px solid var(--border)", color: "var(--gold)", transitionDelay: "0.4s" }}
            >
              <MapPin className="w-3.5 h-3.5" /> Get Directions
            </a>
          </div>

          {/* Contact form — 3 cols */}
          <div className="lg:col-span-3 reveal" style={{ transitionDelay: "0.2s" }}>
            <div className="card-gold p-8 h-full">
              <h3
                className="display text-2xl font-bold mb-2"
                style={{ color: "var(--text)" }}
              >
                Make a Reservation
              </h3>
              <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
                Reserve a table, enquire about events, or just say hello.
              </p>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 className="w-14 h-14 mb-4" style={{ color: "var(--gold)" }} />
                  <h4 className="display text-xl font-bold mb-2" style={{ color: "var(--text)" }}>
                    Message Received!
                  </h4>
                  <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
                    We&apos;ll get back to you shortly. Or reach us directly on WhatsApp.
                  </p>
                  <a
                    href="https://wa.me/2348055910556"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-3 text-xs tracking-[0.2em] uppercase font-medium"
                    style={{ background: "var(--gold)", color: "#080808" }}
                  >
                    Open WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: "var(--muted)" }}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-4 py-3 text-sm bg-transparent placeholder:text-opacity-30 focus:outline-none transition-colors"
                        style={{
                          border: "1px solid var(--border)",
                          color: "var(--text)",
                          background: "rgba(255,255,255,0.02)",
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: "var(--muted)" }}>
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="0800 000 0000"
                        className="w-full px-4 py-3 text-sm bg-transparent focus:outline-none"
                        style={{
                          border: "1px solid var(--border)",
                          color: "var(--text)",
                          background: "rgba(255,255,255,0.02)",
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: "var(--muted)" }}>
                        Occasion
                      </label>
                      <select
                        className="w-full px-4 py-3 text-sm focus:outline-none appearance-none"
                        style={{
                          border: "1px solid var(--border)",
                          color: "var(--muted)",
                          background: "var(--card)",
                        }}
                      >
                        <option>Casual Visit</option>
                        <option>Birthday Celebration</option>
                        <option>Private Event</option>
                        <option>Corporate Event</option>
                        <option>Date Night</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: "var(--muted)" }}>
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-3 text-sm focus:outline-none"
                        style={{
                          border: "1px solid var(--border)",
                          color: "var(--muted)",
                          background: "rgba(255,255,255,0.02)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: "var(--muted)" }}>
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={msg}
                      onChange={e => setMsg(e.target.value)}
                      placeholder="Tell us about your visit, number of guests, special requests..."
                      className="w-full px-4 py-3 text-sm bg-transparent focus:outline-none resize-none"
                      style={{
                        border: "1px solid var(--border)",
                        color: "var(--text)",
                        background: "rgba(255,255,255,0.02)",
                      }}
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-4 text-xs tracking-[0.25em] uppercase font-medium transition-all disabled:opacity-50 hover:opacity-80"
                      style={{ background: "var(--gold)", color: "#080808" }}
                    >
                      {loading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25"/>
                            <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                          </svg>
                          Sending...
                        </span>
                      ) : "Send Reservation"}
                    </button>
                    <a
                      href="https://wa.me/2348055910556?text=Hello%20Etolum!%20I%27d%20like%20to%20make%20a%20reservation."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-4 text-xs tracking-[0.2em] uppercase font-medium transition-all hover:opacity-80"
                      style={{ background: "#25D366", color: "#fff" }}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
