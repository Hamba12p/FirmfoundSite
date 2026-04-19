import Link from "next/link";

const FALLBACK_EVENTS = [
  { id: "1", title: "Cultural Day – Appreciating Diversity", date: "2025-08-09", description: "Our annual Cultural Day celebrating the rich diversity of Uganda.", category: "cultural" },
  { id: "2", title: "End of Term Thanksgiving", date: "2025-04-30", description: "A spiritual gathering giving thanks for the term's achievements.", category: "spiritual" },
  { id: "3", title: "Sports Gala & Athletics Day", date: "2025-10-15", description: "Inter-class sports competitions across football, basketball and athletics.", category: "sports" },
];

const FALLBACK_QUOTE = { text: "We believe in helping an individual live more consciously within and in the community; helping children be the most they can be.", author: "Firm Found Schools Mission" };

export default function HomePage() {
  const events = FALLBACK_EVENTS;
  const displayQuote = FALLBACK_QUOTE;

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight: "100vh", background: "linear-gradient(135deg, var(--forest) 0%, #0D3317 60%, #081A0E 100%)",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "140px 5vw 80px", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", border: "2px solid rgba(245,197,24,0.1)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "-80px", left: "-80px", width: 400, height: 400, borderRadius: "50%", background: "rgba(245,197,24,0.04)", pointerEvents: "none" }} />

        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 24, width: "fit-content" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--gold)" }} className="pulse-dot" />
          <span style={{ fontFamily: "var(--font-display)", fontSize: 12, fontWeight: 700, color: "var(--gold)", letterSpacing: 3, textTransform: "uppercase" }}>
            Entebbe · Uganda · Est. 2010
          </span>
        </div>

        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(42px, 8vw, 92px)", fontWeight: 800, color: "var(--white)", lineHeight: 1.0, marginBottom: 28, maxWidth: 900 }}>
          Where Every Child<br /><span style={{ color: "var(--gold)" }}>Becomes Their</span><br />Greatest Self
        </h1>
        <p style={{ fontSize: "clamp(15px, 2vw, 19px)", color: "rgba(255,255,255,0.75)", maxWidth: 540, lineHeight: 1.7, marginBottom: 40 }}>
          A Christian-founded, co-educational daycare, kindergarten and primary school in Katabi, Entebbe — nurturing intellect, character, creativity and faith since 2010.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <Link href="/contact" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, background: "var(--gold)", color: "var(--ink)", padding: "16px 32px", borderRadius: 4, textDecoration: "none", border: "2px solid var(--gold)" }}>Enrol Your Child →</Link>
          <Link href="/about" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, background: "transparent", color: "var(--white)", padding: "16px 32px", borderRadius: 4, textDecoration: "none", border: "2px solid rgba(255,255,255,0.3)" }}>Our Story</Link>
        </div>
        <div style={{ marginTop: 80, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 1, background: "rgba(245,197,24,0.15)", borderRadius: 8, overflow: "hidden", maxWidth: 700, border: "1px solid rgba(245,197,24,0.2)" }}>
          {[["2010","Year Founded"],["2","Campuses"],["P1–P7","Primary Levels"],["6","Core Pillars"]].map(([num, label]) => (
            <div key={label} style={{ padding: "24px 16px", textAlign: "center", background: "rgba(0,0,0,0.2)" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "var(--gold)" }}>{num}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE VALUES */}
      <section style={{ padding: "100px 5vw", background: "var(--mist)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label">Who We Are</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(30px, 5vw, 50px)", marginBottom: 16, color: "var(--ink)" }}>Built on a <span style={{ color: "var(--forest)" }}>Firm Foundation</span></h2>
          <p style={{ color: "rgba(0,0,0,0.6)", fontSize: 16, maxWidth: 580, lineHeight: 1.7, marginBottom: 56 }}>Everything we do flows from four core values that shape how we teach, care and grow together.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
            {[
              { icon: "🙏", value: "God Fearing", desc: "Faith anchors everything — from our curriculum to our community culture.", color: "var(--forest)" },
              { icon: "⚖️", value: "Integrity", desc: "Honesty and transparency in all relationships with children, staff and families.", color: "var(--forest-mid)" },
              { icon: "🤝", value: "Responsibility", desc: "Every child learns accountability — to themselves, their community and God.", color: "var(--copper)" },
              { icon: "⭐", value: "Customer Delight", desc: "Families deserve more than expectations — we aim to genuinely surprise and delight.", color: "var(--gold-dark)" },
            ].map((v) => (
              <div key={v.value} className="card-hover" style={{ background: "var(--white)", borderRadius: 12, padding: "32px 28px", borderTop: `4px solid ${v.color}`, boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{v.icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, marginBottom: 10, color: v.color }}>{v.value}</h3>
                <p style={{ fontSize: 14, color: "rgba(0,0,0,0.6)", lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOLISTIC + VIDEO */}
      <section style={{ padding: "100px 5vw", background: "var(--white)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div>
            <span className="section-label">Our Philosophy</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 20, color: "var(--ink)" }}>Holistic Education — <span style={{ color: "var(--gold-dark)" }}>Every</span> Dimension</h2>
            <p style={{ color: "rgba(0,0,0,0.65)", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>We believe a child is more than a grade. Our holistic model develops six critical dimensions simultaneously.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[["🧠","Intellectual","var(--forest)"],["❤️","Emotional","var(--copper)"],["🤝","Social","var(--forest-mid)"],["🏃","Physical","var(--gold-dark)"],["🎨","Creative","var(--forest-light)"],["✝️","Spiritual","var(--forest)"]].map(([icon, dim, color]) => (
                <div key={dim} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "var(--mist)", borderRadius: 8, borderLeft: `3px solid ${color}` }}>
                  <span style={{ fontSize: 18 }}>{icon}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>{dim}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.15)" }}>
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
              <iframe src="https://www.youtube.com/embed/ymgY18WFLdc" title="Firm Found Schools Cultural Day 2024" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />
            </div>
            <div style={{ padding: "16px 20px", background: "var(--forest)", color: "var(--white)" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14 }}>Cultural Day 2024 — Katabi Campus</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>Theme: Appreciating Cultural Diversity</div>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section style={{ padding: "80px 5vw", background: "var(--forest)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0.04, backgroundImage: "radial-gradient(circle, var(--gold) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div style={{ fontSize: 80, color: "var(--gold)", lineHeight: 1, marginBottom: -20, opacity: 0.3, fontFamily: "Georgia, serif" }}>"</div>
          <blockquote style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "clamp(18px, 3vw, 28px)", color: "var(--white)", lineHeight: 1.5, marginBottom: 24 }}>{displayQuote.text}</blockquote>
          <cite style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--gold)", letterSpacing: 2, textTransform: "uppercase", fontStyle: "normal" }}>— {displayQuote.author}</cite>
        </div>
      </section>

      {/* EVENTS */}
      <section style={{ padding: "100px 5vw", background: "var(--mist)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 16 }}>
            <div>
              <span className="section-label">What&apos;s Happening</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(26px, 4vw, 42px)", color: "var(--ink)" }}>Upcoming <span style={{ color: "var(--forest)" }}>Events</span></h2>
            </div>
            <Link href="/news" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--forest)", textDecoration: "none" }}>View All →</Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {events.map((event) => {
              const catColors: Record<string, string> = { cultural: "var(--copper)", sports: "var(--gold-dark)", spiritual: "var(--forest)", academic: "var(--forest-mid)", other: "var(--slate)" };
              const color = catColors[event.category] || "var(--forest)";
              return (
                <div key={event.id} className="card-hover" style={{ background: "var(--white)", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
                  <div style={{ height: 6, background: color }} />
                  <div style={{ padding: "24px 24px 28px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color, background: `${color}22`, padding: "4px 10px", borderRadius: 3 }}>{event.category}</span>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, margin: "12px 0 8px", color: "var(--ink)", lineHeight: 1.3 }}>{event.title}</h3>
                    <p style={{ fontSize: 14, color: "rgba(0,0,0,0.6)", lineHeight: 1.6, marginBottom: 16 }}>{event.description}</p>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13, color }}>📅 {new Date(event.date).toLocaleDateString("en-UG", { year: "numeric", month: "long", day: "numeric" })}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section style={{ padding: "80px 5vw", background: "var(--ink)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 2 }}>
            {[
              { level: "Daycare", ages: "Infants & Toddlers", icon: "🍼", desc: "Safe, loving early care in a nurturing environment." },
              { level: "Kindergarten", ages: "Ages 3–5", icon: "🌱", desc: "Play-based foundations in literacy, numeracy and creativity." },
              { level: "Primary 1–3", ages: "Ages 6–9", icon: "📚", desc: "Core curriculum with emphasis on strong academic habits." },
              { level: "Primary 4–7", ages: "Ages 10–13", icon: "🎓", desc: "Comprehensive PLE preparation with holistic development." },
            ].map((prog, i) => (
              <div key={prog.level} style={{ padding: "36px 28px", background: i % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)", borderLeft: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{prog.icon}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: "var(--gold)", marginBottom: 4 }}>{prog.level}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>{prog.ages}</div>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>{prog.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 5vw", background: "var(--gold)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(28px, 5vw, 54px)", color: "var(--ink)", marginBottom: 16 }}>Ready to Join Our Family?</h2>
        <p style={{ fontSize: 17, color: "rgba(0,0,0,0.65)", maxWidth: 480, margin: "0 auto 32px", lineHeight: 1.6 }}>Give your child the foundation they deserve — holistic, Christ-centred, and world-class.</p>
        <Link href="/contact" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, background: "var(--forest)", color: "var(--white)", padding: "18px 40px", borderRadius: 4, textDecoration: "none", display: "inline-block" }}>Apply for Admission →</Link>
      </section>
    </div>
  );
}
