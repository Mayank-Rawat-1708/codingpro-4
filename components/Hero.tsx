"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronDown, CheckCircle, Loader2, GraduationCap, Monitor, TrendingUp } from "lucide-react";
import { STATS, PROGRAMS } from "@/lib/data";

/* ── Animated counter ─────────────────────────────────────── */
function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started.current) return;
      started.current = true;
      const dur = 1600, steps = 55, inc = target / steps;
      let cur = 0;
      const t = setInterval(() => { cur += inc; if (cur >= target) { setCount(target); clearInterval(t); } else setCount(Math.floor(cur)); }, dur / steps);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Enquiry Form ─────────────────────────────────────────── */
function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [prog, setProg] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false); setDone(true);
    setTimeout(() => { setDone(false); setName(""); setPhone(""); setProg(""); }, 4000);
  };

  return (
    <div style={{ background: "var(--white)", border: "1px solid var(--border)", borderRadius: "20px", padding: "32px 28px", boxShadow: "var(--shadow-lg)" }}>
      {/* Navy top accent */}
      <div style={{ height: "4px", background: "linear-gradient(90deg,var(--navy-800),var(--blue-600))", borderRadius: "4px 4px 0 0", margin: "-32px -28px 24px", borderTopLeftRadius: "20px", borderTopRightRadius: "20px" }} />

      <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--navy-700)", marginBottom: "6px" }}>Quick Enquiry</p>
      <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>Get the Brochure Free</h3>
      <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "20px" }}>Our counsellor will reach out within 24 hours.</p>

      {done && (
        <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "12px 16px", marginBottom: "18px", fontSize: "14px", color: "#15803d" }}>
          <CheckCircle size={16} /> We'll be in touch soon!
        </div>
      )}

      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <input required className="input-base" placeholder="Full Name *" value={name} onChange={e => setName(e.target.value)} />
        <input required className="input-base" type="tel" placeholder="WhatsApp Number *" value={phone} onChange={e => setPhone(e.target.value)} />
        <select className="input-base" value={prog} onChange={e => setProg(e.target.value)} style={{ color: prog ? "var(--text-primary)" : "var(--text-muted)" }}>
          <option value="">Course of Interest (Optional)</option>
          <optgroup label="B.Tech"><option>Data Science</option><option>CSE-AI</option><option>CSE-AI/ML</option><option>AI/ML</option><option>CSE</option><option>IT</option><option>Big Data Analytics</option><option>Computer Engineering</option></optgroup>
          <optgroup label="BCA"><option>Full Stack Development</option><option>Cloud & DevOps</option><option>Mobile Development</option></optgroup>
          <optgroup label="Executive MBA"><option>Technology Leadership</option><option>AI for Business</option></optgroup>
        </select>
        <button type="submit" className="btn-blue" disabled={loading} style={{ width: "100%", padding: "14px", fontSize: "15px", marginTop: "4px", opacity: loading ? 0.75 : 1 }}>
          {loading ? <><Loader2 size={15} style={{ animation: "spin 1s linear infinite" }} /> Sending…</> : <><ArrowRight size={15} /> Download Brochure</>}
        </button>
        <button type="button" className="btn-secondary" style={{ width: "100%", padding: "12px" }} onClick={() => { const el = document.getElementById("contact"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}>
          Enquire Now
        </button>
        <p style={{ fontSize: "11px", color: "var(--text-muted)", textAlign: "center", lineHeight: 1.5 }}>By proceeding you agree to our Terms & Privacy Policy.</p>
      </form>

      <div style={{ marginTop: "18px", paddingTop: "16px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
        <span style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 500 }}>Recognised by:</span>
        {["UGC", "NSDC", "Times of India"].map(r => (
          <span key={r} style={{ fontSize: "11px", fontWeight: 600, color: "var(--navy-700)", background: "var(--navy-50)", borderRadius: "100px", padding: "3px 9px", border: "1px solid var(--navy-100)" }}>{r}</span>
        ))}
      </div>
    </div>
  );
}

/* ── Program Section (with id="programs") ─────────────────── */
export function ProgramsSection() {
  const icons = [GraduationCap, Monitor, TrendingUp];
  const images = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80", // students at laptops
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80", // coding
    "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",  // business meeting
  ];
  const accentDark = ["var(--navy-800)", "#166534", "#92400e"];

  return (
    <section id="programs" style={{ padding: "90px 0", background: "var(--gray-50)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <div className="section-badge">Degree Programs</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, marginBottom: "14px" }}>
            Choose Your <span className="gradient-text">Program</span>
          </h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.75 }}>
            UGC-approved programs designed by IIT-IIM graduates — built for the jobs of tomorrow.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
          {PROGRAMS.map((p, i) => {
            const Icon = icons[i];
            return (
              <div key={p.id} style={{
                background: "var(--white)", borderRadius: "20px", overflow: "hidden",
                border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)",
                transition: "all 0.28s cubic-bezier(0.4,0,0.2,1)",
                cursor: "pointer",
              }}
                onClick={() => { const el = document.getElementById("curriculum"); if (el) el.scrollIntoView({ behavior: "smooth" }); }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "var(--shadow-lg)"; el.style.borderColor = "var(--navy-100)"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.boxShadow = "var(--shadow-sm)"; el.style.borderColor = "var(--border)"; }}>
                {/* Cover image */}
                <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                  <img src={images[i]} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = "scale(1.05)"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = "scale(1)"} />
                  {/* Overlay gradient */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,22,40,0.75) 0%, transparent 60%)" }} />
                  {/* Duration badge */}
                  <span style={{ position: "absolute", top: "14px", right: "14px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", color: "#fff", fontSize: "12px", fontWeight: 600, padding: "4px 12px", borderRadius: "100px", border: "1px solid rgba(255,255,255,0.25)" }}>
                    {p.duration}
                  </span>
                  {/* Title on image */}
                  <div style={{ position: "absolute", bottom: "14px", left: "18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={16} color="#fff" />
                      </div>
                      <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", fontWeight: 800, color: "#fff", margin: 0, letterSpacing: "-0.5px" }}>{p.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: "20px 22px 24px" }}>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "16px" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontSize: "11px", fontWeight: 600, color: accentDark[i], background: p.color, borderRadius: "100px", padding: "4px 10px" }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--navy-700)", fontSize: "14px", fontWeight: 600 }}>
                    Explore Curriculum <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          #programs .container > div:last-child { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          #programs { padding: 60px 0 !important; }
        }
      `}</style>
    </section>
  );
}

/* ── Hero ─────────────────────────────────────────────────── */
export default function Hero() {
  const scrollTo = (id: string) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); };

  // Unsplash images for the floating collage
  const heroImages = [
    { src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80", label: "Smart Classroom" },
    { src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80", label: "Student Events" },
    { src: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&q=80", label: "Industry Internship" },
  ];

  return (
    <>
      <section id="hero" style={{
        padding: "80px 0 70px",
        background: `radial-gradient(ellipse 80% 60% at 75% 20%, rgba(219,234,254,0.6) 0%, transparent 55%),
                     radial-gradient(ellipse 50% 50% at 5% 80%, rgba(238,242,255,0.35) 0%, transparent 50%),
                     var(--white)`,
      }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "64px", alignItems: "start" }}>

            {/* Left */}
            <div>
              <div className="section-badge">
                <span className="pulse-dot" style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", background: "var(--navy-700)", flexShrink: 0 }} />
                UGC Approved · Applications Open
              </div>

              <h1 style={{ fontSize: "clamp(34px,4.5vw,56px)", fontWeight: 800, lineHeight: 1.08, marginBottom: "22px", maxWidth: "560px" }}>
                Best Industry-Ready<br />
                <span className="gradient-text">B.Tech &amp; Degree</span><br />
                Programs in India
              </h1>

              <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "36px", maxWidth: "500px" }}>
                8 specializations in CSE, AI/ML, Data Science &amp; more. IIT-IIM
                curriculum with real-world internships from Year 2, across 15+ states.
              </p>

              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "52px" }}>
                <button onClick={() => scrollTo("contact")} className="btn-primary" style={{ padding: "14px 30px", fontSize: "16px" }}>
                  Download Brochure <ArrowRight size={17} />
                </button>
                <button onClick={() => scrollTo("programs")} className="btn-secondary" style={{ padding: "14px 24px", fontSize: "16px" }}>
                  Explore Programs <ChevronDown size={17} />
                </button>
              </div>

              {/* Stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "2px", background: "var(--border)", borderRadius: "16px", overflow: "hidden", boxShadow: "var(--shadow-sm)", marginBottom: "44px" }}>
                {STATS.map((s, i) => (
                  <div key={i} style={{ background: i % 2 === 0 ? "var(--white)" : "var(--gray-50)", padding: "20px 12px", textAlign: "center" }}>
                    <div className="counter-num" style={{ fontSize: "26px", color: "var(--navy-800)" }}>
                      <Counter target={s.value} suffix={s.suffix} />
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "4px" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Image collage */}
              <div style={{ display: "flex", gap: "12px" }}>
                {heroImages.map((img, i) => (
                  <div key={i} style={{ flex: 1, borderRadius: "14px", overflow: "hidden", height: "110px", position: "relative", boxShadow: "var(--shadow-md)", border: "1px solid var(--border)" }}>
                    <img src={img.src} alt={img.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,22,40,0.6) 0%, transparent 60%)" }} />
                    <span style={{ position: "absolute", bottom: "8px", left: "10px", color: "#fff", fontSize: "11px", fontWeight: 600, letterSpacing: "0.3px" }}>{img.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — sticky form */}
            <div style={{ position: "sticky", top: "86px" }}>
              <EnquiryForm />

              {/* Social proof below form */}
              <div style={{ marginTop: "16px", padding: "16px 18px", background: "var(--navy-800)", borderRadius: "14px", display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ display: "flex" }}>
                  {["RS","PN","AG","MK"].map((init, i) => (
                    <div key={i} style={{ width: "30px", height: "30px", borderRadius: "50%", background: i === 0 ? "var(--blue-600)" : i === 1 ? "#16a34a" : i === 2 ? "#d97706" : "#7c3aed", border: "2px solid var(--navy-800)", marginLeft: i === 0 ? 0 : "-8px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontSize: "10px", fontWeight: 700, color: "#fff", flexShrink: 0 }}>{init}</div>
                  ))}
                </div>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)", lineHeight: 1.4, margin: 0 }}>
                  <strong style={{ color: "#fff" }}>500+ students</strong> enrolled this year
                </p>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            #hero .container > div { grid-template-columns: 1fr !important; }
            #hero .container > div > div:last-child { position: static !important; }
          }
          @media (max-width: 600px) {
            #hero .container > div > div:first-child > div:nth-child(5) { grid-template-columns: repeat(2,1fr) !important; }
          }
        `}</style>
      </section>
    </>
  );
}
