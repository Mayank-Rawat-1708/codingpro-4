"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RECOGNITIONS, FEATURES, AI_TOOLS, MENTORS } from "@/lib/data";

/* ── Recognition Bar ──────────────────────────────────────── */
export function RecognitionBar() {
  const items = [...RECOGNITIONS, ...RECOGNITIONS];
  return (
    <div style={{ background: "var(--navy-800)", padding: "13px 0", overflow: "hidden" }}>
      <div className="marquee-track">
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "0 28px", flexShrink: 0 }}>
            <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "rgba(255,255,255,0.3)", flexShrink: 0 }} />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.75)", whiteSpace: "nowrap", letterSpacing: "0.3px" }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Features ─────────────────────────────────────────────── */
export function Features() {
  return (
    <section id="features" style={{ padding: "90px 0", background: "var(--white)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <div className="section-badge">Why CodingPro</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", fontWeight: 800, marginBottom: "14px" }}>
            Why Our B.Tech Sets You{" "}
            <span className="gradient-text">Ahead</span>
          </h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.75 }}>
            Every program is engineered with one goal — to make you the most hirable, most capable engineer in the room.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "20px" }}>
          {FEATURES.map((f, i) => (
            <div key={i} className="card" style={{ padding: "28px 24px" }}>
              <div style={{ width: "50px", height: "50px", borderRadius: "13px", background: i % 3 === 0 ? "var(--navy-800)" : i % 3 === 1 ? "var(--blue-600)" : "var(--navy-600)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", marginBottom: "16px" }}>
                {f.icon}
              </div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "16px", fontWeight: 700, marginBottom: "9px" }}>{f.title}</h3>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats band */}
        <div style={{ marginTop: "60px", background: "var(--navy-800)", borderRadius: "20px", padding: "40px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "0", textAlign: "center" }}>
          {[["500+","Students Enrolled"],["98%","Placement Rate"],["100+","Industry Partners"],["15+","States Covered"]].map(([val, lbl], i) => (
            <div key={i} style={{ padding: "10px", borderRight: i < 3 ? "1px solid rgba(255,255,255,0.1)" : "none" }}>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "34px", fontWeight: 800, color: "#fff", letterSpacing: "-1px" }}>{val}</div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.55)", textTransform: "uppercase", letterSpacing: "0.7px", marginTop: "4px" }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── AI Tools ─────────────────────────────────────────────── */
export function AITools() {
  const [active, setActive] = useState(0);
  const tool = AI_TOOLS[active];
  // Unsplash images per tool
  const toolImages = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80",  // lab/tech
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80",  // phone/app
    "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=700&q=80",  // resume/doc
    "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=700&q=80",  // interview
  ];

  return (
    <section id="ai-tools" style={{ padding: "90px 0", background: "var(--gray-50)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "52px" }}>
          <div className="section-badge">Our Tech Additions</div>
          <h2 style={{ fontSize: "clamp(26px,3.5vw,40px)", fontWeight: 800, marginBottom: "12px" }}>
            AI-Powered Learning Experience
          </h2>
          <p style={{ fontSize: "17px", color: "var(--text-secondary)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.75 }}>
            Four proprietary tools that give CodingPro students an unfair advantage.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "40px", flexWrap: "wrap" }}>
          {AI_TOOLS.map((t, i) => (
            <button key={i} onClick={() => setActive(i)} style={{ padding: "10px 22px", borderRadius: "100px", border: `1.5px solid ${i === active ? "var(--navy-700)" : "var(--border-2)"}`, background: i === active ? "var(--navy-800)" : "var(--white)", color: i === active ? "#fff" : "var(--text-secondary)", fontSize: "14px", fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.22s", display: "flex", alignItems: "center", gap: "8px", boxShadow: i === active ? "var(--shadow-navy)" : "var(--shadow-sm)" }}>
              <span>{t.icon}</span> {t.title}
            </button>
          ))}
        </div>

        {/* Tool card with image */}
        <div style={{ maxWidth: "860px", margin: "0 auto", background: "var(--white)", border: "1px solid var(--border)", borderRadius: "22px", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
          <div style={{ height: "4px", background: "linear-gradient(90deg,var(--navy-800),var(--blue-600))" }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            {/* Left: image + title */}
            <div style={{ position: "relative", minHeight: "320px" }}>
              <img src={toolImages[active]} alt={tool.title} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(10,22,40,0.82) 0%,rgba(10,22,40,0.5) 100%)" }} />
              <div style={{ position: "absolute", inset: 0, padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "26px", marginBottom: "16px" }}>{tool.icon}</div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", fontWeight: 800, color: "#fff", marginBottom: "8px" }}>{tool.title}</h3>
                <p style={{ fontSize: "15px", fontWeight: 600, color: "rgba(255,255,255,0.8)", margin: 0 }}>{tool.headline}</p>
              </div>
            </div>
            {/* Right: bullets */}
            <div style={{ padding: "36px 32px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "14px" }}>
              {tool.points.map((pt, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "13px 16px", background: "var(--gray-50)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                  <div style={{ width: "22px", height: "22px", borderRadius: "50%", flexShrink: 0, background: "var(--navy-800)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 700, marginTop: "1px" }}>✓</div>
                  <span style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.55 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Mentors ──────────────────────────────────────────────── */
export function Mentors() {
  const [offset, setOffset] = useState(0);
  const perPage = 4, maxOff = Math.max(0, MENTORS.length - perPage);

  // Mentor background image
  const bgImg = "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80";

  return (
    <section id="mentors" style={{ padding: "90px 0", background: "var(--white)" }}>
      <div className="container">
        {/* Navy banner header */}
        <div style={{ background: "var(--navy-800)", borderRadius: "20px", padding: "48px 48px 0", marginBottom: "40px", position: "relative", overflow: "hidden" }}>
          <img src={bgImg} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.08 }} />
          <div style={{ position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", paddingBottom: "40px" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "100px", padding: "5px 14px", fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.8)", marginBottom: "16px" }}>Expert Faculty</div>
              <h2 style={{ fontSize: "clamp(26px,3.5vw,40px)", fontWeight: 800, color: "#fff", marginBottom: "10px" }}>
                Our Expert Mentors Are Here<br />To Help You Become Future Tech Leaders
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.6)", maxWidth: "440px", lineHeight: 1.7 }}>
                Practitioners from IIT, IIM, and top tech companies — not just academics.
              </p>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              {[{ fn: () => setOffset(o => Math.max(0,o-1)), Icon: ChevronLeft, can: offset > 0 }, { fn: () => setOffset(o => Math.min(maxOff,o+1)), Icon: ChevronRight, can: offset < maxOff }].map(({ fn, Icon, can }, i) => (
                <button key={i} onClick={fn} disabled={!can} style={{ width: "42px", height: "42px", borderRadius: "50%", border: `1.5px solid ${can ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.1)"}`, background: can ? "rgba(255,255,255,0.1)" : "transparent", color: can ? "#fff" : "rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", cursor: can ? "pointer" : "default", transition: "all 0.18s" }}
                  onMouseEnter={e => { if (can) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.2)"; }}
                  onMouseLeave={e => { if (can) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.1)"; }}>
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cards */}
        <div style={{ overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${MENTORS.length}, calc((100% - 48px) / 4))`, gap: "16px", transform: `translateX(calc(-${offset} * (calc((100% - 48px) / 4) + 16px)))`, transition: "transform 0.42s cubic-bezier(0.4,0,0.2,1)" }}>
            {MENTORS.map((m, i) => (
              <div key={i} className="card" style={{ padding: "24px", flexShrink: 0 }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: m.color, border: "2px solid var(--navy-100)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontSize: "16px", fontWeight: 700, color: "var(--navy-800)", marginBottom: "14px" }}>{m.initials}</div>
                <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "15px", fontWeight: 700, marginBottom: "5px" }}>{m.name}</h4>
                <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "10px", lineHeight: 1.4 }}>{m.role}</p>
                <span style={{ fontSize: "11px", color: "var(--navy-700)", fontWeight: 600, background: "var(--navy-50)", borderRadius: "100px", padding: "4px 10px", border: "1px solid var(--navy-100)", display: "inline-block" }}>{m.company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
