"use client";
// ============================================================
// Testimonials — white theme cards
// FAQ          — accordion with smooth animation
// CTABanner    — full-width conversion section
// Footer       — with all links, contact, social, auth CTAs
// ============================================================
import { useState } from "react";
import { Star, Plus, Minus, ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { TESTIMONIALS, FAQS } from "@/lib/data";

/* ── Testimonials ─────────────────────────────────────────── */
export function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: "90px 0", background: "var(--white)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <div className="section-badge">Student Stories</div>
          <h2 style={{ fontSize: "clamp(26px,3.5vw,40px)", fontWeight: 800, marginBottom: "12px" }}>
            Why Students Love<br />
            <span className="gradient-text">Learning with CodingPro</span>
          </h2>
          <p style={{ fontSize: "16px", color: "var(--text-secondary)",
            maxWidth: "440px", margin: "0 auto", lineHeight: 1.75 }}>
            Real outcomes. Real students. Real placements.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "20px" }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="card" style={{ padding: "28px 24px",
              display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", gap: "3px" }}>
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} fill="var(--blue-500)" color="var(--blue-500)" />
                ))}
              </div>
              <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", lineHeight: 1.75,
                fontStyle: "italic", flex: 1, margin: 0 }}>
                "{t.text}"
              </p>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px",
                display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  background: "var(--blue-50)", color: "var(--blue-600)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--font-heading)", fontSize: "13px", fontWeight: 700, flexShrink: 0,
                }}>
                  {t.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>{t.name}</div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{t.role}</div>
                  <div style={{ fontSize: "11px", color: "var(--blue-600)", fontWeight: 600, marginTop: "2px" }}>
                    {t.program}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────── */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" style={{ padding: "90px 0", background: "var(--gray-50)" }}>
      <div className="container">
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "52px" }}>
            <div className="section-badge">FAQ</div>
            <h2 style={{ fontSize: "clamp(26px,3.5vw,40px)", fontWeight: 800, marginBottom: "12px" }}>
              Frequently Asked Questions
            </h2>
            <p style={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.75 }}>
              Everything you need to know before taking the leap.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={i} style={{
                  background:   "var(--white)",
                  border:       `1.5px solid ${isOpen ? "var(--blue-200)" : "var(--border)"}`,
                  borderRadius: "14px",
                  overflow:     "hidden",
                  boxShadow:    isOpen ? "0 4px 16px rgba(37,99,235,0.08)" : "var(--shadow-sm)",
                  transition:   "all 0.22s ease",
                }}>
                  <button onClick={() => setOpen(isOpen ? null : i)} style={{
                    width: "100%", display: "flex", alignItems: "center",
                    justifyContent: "space-between", padding: "20px 24px",
                    background: "transparent", border: "none", cursor: "pointer",
                    gap: "16px", fontFamily: "var(--font-body)", textAlign: "left",
                  }}>
                    <span style={{ fontSize: "15px", fontWeight: 500,
                      color: isOpen ? "var(--blue-700)" : "var(--text-primary)", lineHeight: 1.5 }}>
                      {faq.q}
                    </span>
                    <span style={{
                      width: "28px", height: "28px", borderRadius: "50%", flexShrink: 0,
                      background: isOpen ? "var(--blue-600)" : "var(--gray-100)",
                      border: `1px solid ${isOpen ? "var(--blue-600)" : "var(--border)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: isOpen ? "#fff" : "var(--text-secondary)", transition: "all 0.2s",
                    }}>
                      {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                    </span>
                  </button>
                  <div className={`faq-body${isOpen ? " open" : ""}`}>
                    <p style={{ padding: "0 24px 20px", fontSize: "14.5px",
                      color: "var(--text-secondary)", lineHeight: 1.75, margin: 0 }}>
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── CTA Banner ───────────────────────────────────────────── */
export function CTABanner() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="contact" style={{ padding: "0 0 90px" }}>
      <div className="container">
        <div style={{
          background:   "linear-gradient(135deg, var(--blue-600) 0%, var(--indigo-600) 100%)",
          borderRadius: "24px",
          padding:      "72px 60px",
          textAlign:    "center",
          position:     "relative",
          overflow:     "hidden",
          boxShadow:    "0 20px 60px rgba(37,99,235,0.25)",
        }}>
          {/* Decorative rings */}
          {[200, 340, 480].map((size, i) => (
            <div key={i} style={{
              position: "absolute", top: "50%", left: "50%",
              width: `${size}px`, height: `${size}px`,
              transform: "translate(-50%, -50%)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "50%", pointerEvents: "none",
            }} />
          ))}

          <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "2px",
            textTransform: "uppercase", color: "rgba(255,255,255,0.7)", marginBottom: "16px" }}>
            Applications Open
          </p>
          <h2 style={{ fontSize: "clamp(28px,4vw,48px)", fontWeight: 800,
            color: "#fff", marginBottom: "16px", position: "relative" }}>
            Experience the Future<br />of Education
          </h2>
          <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.8)",
            maxWidth: "480px", margin: "0 auto 36px", lineHeight: 1.75, position: "relative" }}>
            Join 500+ students already learning with CodingPro's industry-aligned programs across India.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "14px",
            flexWrap: "wrap", position: "relative" }}>
            <button onClick={() => scrollTo("hero")} style={{
              padding: "14px 32px", borderRadius: "10px", border: "none",
              background: "#fff", color: "var(--blue-700)",
              fontSize: "16px", fontWeight: 600, cursor: "pointer",
              fontFamily: "var(--font-body)", transition: "all 0.2s",
              display: "flex", alignItems: "center", gap: "8px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)"; }}>
              Download Brochure <ArrowRight size={17} />
            </button>
            <button onClick={() => scrollTo("hero")} style={{
              padding: "14px 32px", borderRadius: "10px",
              background: "rgba(255,255,255,0.15)", color: "#fff",
              border: "1.5px solid rgba(255,255,255,0.35)",
              fontSize: "16px", fontWeight: 500, cursor: "pointer",
              fontFamily: "var(--font-body)", transition: "all 0.2s",
              backdropFilter: "blur(8px)",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.22)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.15)"; }}>
              Enquire Now
            </button>
          </div>

          {/* Trust pills */}
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap",
            gap: "14px", marginTop: "44px", paddingTop: "32px",
            borderTop: "1px solid rgba(255,255,255,0.15)", position: "relative" }}>
            {["✓ UGC Approved", "✓ NSDC Recognised", "✓ Times of India", "✓ Economic Times"].map(t => (
              <span key={t} style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────────────────────── */
export function Footer() {
  const scrollTo = (href: string) => {
    if (!href.startsWith("#")) return;
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const offerings = [
    { label: "Campus Training",       href: "#" },
    { label: "Professional Training", href: "#" },
    { label: "AI Campus",             href: "#ai-tools" },
    { label: "B.Tech",                href: "#curriculum" },
    { label: "BCA",                   href: "#curriculum" },
    { label: "For Universities",      href: "#" },
    { label: "EMBA (Students)",       href: "#curriculum" },
    { label: "EMBA (Corporate)",      href: "#" },
  ];

  const company = [
    { label: "About Us",          href: "#" },
    { label: "Contact Us",        href: "#contact" },
    { label: "Blog",              href: "#" },
    { label: "Our Team",          href: "#mentors" },
    { label: "Privacy Policy",    href: "#" },
    { label: "Terms & Conditions",href: "#" },
    { label: "FAQ",               href: "#faq" },
  ];

  return (
    <footer style={{ background: "var(--gray-900)", color: "#fff", padding: "64px 0 32px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr 1fr 200px", gap: "48px", marginBottom: "48px" }}>

          {/* Brand */}
          <div>
            <div style={{ fontFamily: "var(--font-heading)", fontSize: "22px",
              fontWeight: 800, letterSpacing: "-0.5px", marginBottom: "14px" }}>
              Coding<span style={{ color: "var(--blue-300)" }}>Pro</span>
            </div>
            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: "20px" }}>
              Managed by CODE4BOTS TECHNOLOGIES PVT LTD
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { Icon: Phone, text: "+91 98198 04464",          href: "tel:+919819804464" },
                { Icon: Mail,  text: "support@codingpro.online", href: "mailto:support@codingpro.online" },
                { Icon: MapPin,text: "Devraj Mall, Ahmedabad",   href: "#" },
              ].map(({ Icon, text, href }) => (
                <a key={text} href={href} style={{
                  display: "flex", alignItems: "flex-start", gap: "10px",
                  fontSize: "13px", color: "rgba(255,255,255,0.5)",
                  textDecoration: "none", transition: "color 0.15s",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.85)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.5)"}>
                  <Icon size={14} style={{ color: "var(--blue-300)", marginTop: "1px", flexShrink: 0 }} />
                  {text}
                </a>
              ))}
            </div>
          </div>

          {/* Offerings */}
          <div>
            <h4 style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px",
              textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "18px" }}>
              Offerings
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {offerings.map(l => (
                <a key={l.label} href={l.href}
                  onClick={e => { e.preventDefault(); scrollTo(l.href); }}
                  style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)",
                    textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#fff"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)"}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px",
              textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "18px" }}>
              Company
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {company.map(l => (
                <a key={l.label} href={l.href}
                  onClick={e => { e.preventDefault(); scrollTo(l.href); }}
                  style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)",
                    textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#fff"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)"}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social + CTAs */}
          <div>
            <h4 style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1.4px",
              textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "18px" }}>
              Follow Us
            </h4>
            <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
              {[
                { href: "https://www.instagram.com/codingpro.online/", label: "IG", emoji: "📸" },
                { href: "https://www.facebook.com/p/Coding-Pro-100063771714687/", label: "FB", emoji: "👥" },
                { href: "https://www.linkedin.com/company/codingprofessional/", label: "LI", emoji: "💼" },
              ].map(({ href, label, emoji }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ width: "38px", height: "38px", borderRadius: "10px",
                    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "16px", transition: "all 0.18s", textDecoration: "none" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.14)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.2)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)"; }}>
                  {emoji}
                </a>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <a href="#" onClick={e => { e.preventDefault(); document.getElementById("navbar")?.querySelector("button:last-child") && (document.getElementById("navbar")!.querySelector("button:last-child") as HTMLButtonElement).click(); }}
                style={{ display: "block", width: "100%", padding: "11px 16px",
                  background: "var(--blue-600)", color: "#fff", borderRadius: "9px",
                  fontSize: "14px", fontWeight: 500, textAlign: "center",
                  transition: "background 0.18s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "var(--blue-700)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "var(--blue-600)"}>
                Create Account
              </a>
              <a href="#" style={{ display: "block", width: "100%", padding: "11px 16px",
                background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(255,255,255,0.12)", borderRadius: "9px",
                fontSize: "14px", textAlign: "center", transition: "all 0.18s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"; (e.currentTarget as HTMLElement).style.color = "#fff"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)"; }}>
                Sign In
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "24px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "12px" }}>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)" }}>
            © {new Date().getFullYear()} CodingPro · CODE4BOTS TECHNOLOGIES PVT LTD. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "20px" }}>
            {["Privacy Policy", "Terms & Conditions"].map(t => (
              <a key={t} href="#" style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)",
                textDecoration: "none", transition: "color 0.15s" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.65)"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.35)"}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1000px) {
          footer .container > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          footer { padding: 40px 0 24px !important; }
          footer .container > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
