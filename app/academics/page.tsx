import Link from "next/link";
export default function AcademicsPage() {
  const timetable = [
    { time: "7:00 – 7:30 AM", activity: "Arrival & Morning Assembly", type: "routine" },
    { time: "7:30 – 8:15 AM", activity: "Mathematics", type: "core" },
    { time: "8:15 – 9:00 AM", activity: "English Language", type: "core" },
    { time: "9:00 – 9:30 AM", activity: "Break / Snack Time", type: "break" },
    { time: "9:30 – 10:15 AM", activity: "Science / Social Studies", type: "core" },
    { time: "10:15 – 11:00 AM", activity: "Religious Education", type: "spiritual" },
    { time: "11:00 – 11:45 AM", activity: "Creative Arts / PE", type: "creative" },
    { time: "11:45 AM – 1:00 PM", activity: "Lunch Break", type: "break" },
    { time: "1:00 – 1:45 PM", activity: "Local Languages / Kiswahili", type: "core" },
    { time: "1:45 – 2:30 PM", activity: "ICT / Library / Club Activities", type: "creative" },
    { time: "2:30 PM", activity: "End of School Day / Prep Begins", type: "routine" },
  ];
  const typeColors: Record<string, string> = { core: "var(--forest)", creative: "var(--copper)", spiritual: "var(--gold-dark)", break: "rgba(0,0,0,0.2)", routine: "var(--forest-mid)" };
  const typeBg: Record<string, string> = { core: "var(--forest-pale)", creative: "#FBF0E8", spiritual: "var(--gold-light)", break: "var(--mist)", routine: "#E8F5EA" };
  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 5vw 60px", background: "var(--ink)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "radial-gradient(circle, var(--gold) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
          <span className="section-label" style={{ color: "rgba(245,197,24,0.6)" }}>What We Teach</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(36px, 6vw, 72px)", color: "var(--white)", lineHeight: 1.05 }}>Academics Built for <span style={{ color: "var(--gold)" }}>Excellence</span></h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 18, maxWidth: 560, lineHeight: 1.7, marginTop: 20 }}>Following the Uganda National Curriculum while going beyond it — building thinkers, leaders and responsible citizens.</p>
        </div>
      </section>

      {/* Programmes */}
      <section style={{ padding: "80px 5vw", background: "var(--white)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label">Programmes Offered</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 48, color: "var(--ink)" }}>From <span style={{ color: "var(--forest)" }}>Daycare to Primary 7</span></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {[
              { icon: "🍼", level: "Daycare", ages: "Infants & Toddlers", color: "var(--copper)", desc: "Secure, loving early care with structured play and developmental activities for our youngest learners.", subjects: ["Sensory Play", "Motor Skills", "Songs & Rhymes", "Socialisation"] },
              { icon: "🌱", level: "Kindergarten", ages: "Ages 3–5", color: "var(--gold-dark)", desc: "Play-based learning that builds the foundational skills for lifelong education and character.", subjects: ["Early Literacy", "Numeracy", "Art & Craft", "Bible Stories", "Music & Movement"] },
              { icon: "📚", level: "Lower Primary (P1–P3)", ages: "Ages 6–9", color: "var(--forest-mid)", desc: "Core academic subjects taught with creativity and care, building confidence and a love for learning.", subjects: ["Mathematics", "English", "Science", "Social Studies", "CRE", "Local Language"] },
              { icon: "🎓", level: "Upper Primary (P4–P7)", ages: "Ages 10–13", color: "var(--forest)", desc: "Rigorous PLE preparation combining academic depth with holistic development for well-rounded graduates.", subjects: ["Mathematics", "English", "Science", "SST", "Religious Education", "ICT", "Creative Arts"] },
            ].map((prog) => (
              <div key={prog.level} className="card-hover" style={{ background: "var(--mist)", borderRadius: 12, padding: "32px 28px", borderTop: `4px solid ${prog.color}` }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{prog.icon}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: 11, color: prog.color, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>{prog.ages}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: "var(--ink)", marginBottom: 12 }}>{prog.level}</h3>
                <p style={{ fontSize: 14, color: "rgba(0,0,0,0.6)", lineHeight: 1.7, marginBottom: 16 }}>{prog.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {prog.subjects.map((s) => (
                    <span key={s} style={{ fontFamily: "var(--font-display)", fontSize: 11, fontWeight: 600, background: "var(--white)", color: prog.color, padding: "3px 8px", borderRadius: 3, border: `1px solid ${prog.color}33` }}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Timetable */}
      <section style={{ padding: "80px 5vw", background: "var(--mist)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <span className="section-label">Sample Schedule</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(26px, 4vw, 40px)", marginBottom: 8, color: "var(--ink)" }}>A Typical School Day</h2>
          <p style={{ color: "rgba(0,0,0,0.6)", fontSize: 15, marginBottom: 36 }}>This sample timetable gives families an overview of how we structure our day. Actual timetables per class are managed and updated in real-time by school administration.</p>
          <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 30px rgba(0,0,0,0.08)" }}>
            {timetable.map((row, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "160px 1fr", background: i % 2 === 0 ? "var(--white)" : "var(--forest-pale)", borderBottom: "1px solid rgba(0,0,0,0.05)" }}>
                <div style={{ padding: "16px 20px", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, color: "rgba(0,0,0,0.5)", borderRight: "3px solid " + typeColors[row.type], display: "flex", alignItems: "center" }}>{row.time}</div>
                <div style={{ padding: "16px 20px", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 15, color: typeColors[row.type], display: "flex", alignItems: "center" }}>{row.activity}</div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 16, fontSize: 13, color: "rgba(0,0,0,0.4)", textAlign: "center" }}>* Class-specific timetables updated by administration each term. Contact school for current timetable.</p>
        </div>
      </section>

      {/* Uganda Curriculum Note */}
      <section style={{ padding: "60px 5vw", background: "var(--forest)", textAlign: "center" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(22px, 3vw, 34px)", color: "var(--white)", marginBottom: 16 }}>Fully Accredited · Uganda National Curriculum</h3>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, lineHeight: 1.7, marginBottom: 28 }}>Firm Found Schools Katabi is a registered private primary school under the Ministry of Education and Sports, Uganda — preparing every learner for the Primary Leaving Examination (PLE) and beyond.</p>
          <Link href="/contact" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, background: "var(--gold)", color: "var(--ink)", padding: "14px 32px", borderRadius: 4, textDecoration: "none", display: "inline-block" }}>Enquire About Admission →</Link>
        </div>
      </section>
    </div>
  );
}
