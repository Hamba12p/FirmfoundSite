import Link from "next/link";
export default function AboutPage() {
  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 5vw 60px", background: "var(--forest)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -100, top: -100, width: 500, height: 500, borderRadius: "50%", background: "rgba(245,197,24,0.06)" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label" style={{ color: "rgba(255,255,255,0.5)" }}>Our Story</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(36px, 6vw, 72px)", color: "var(--white)", lineHeight: 1.05, maxWidth: 700 }}>A School Built on the <span style={{ color: "var(--gold)" }}>Rock</span></h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 18, maxWidth: 560, lineHeight: 1.7, marginTop: 20 }}>Since 2010, Firm Found Schools has been shaping futures in Entebbe — with faith, care and an uncompromising commitment to every child&apos;s potential.</p>
        </div>
      </section>
      <section style={{ padding: "80px 5vw", background: "var(--white)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64, alignItems: "start" }}>
          <div>
            <span className="section-label">Founding Story</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(26px, 3vw, 38px)", marginBottom: 20, color: "var(--ink)" }}>From Bugonga to Katabi</h2>
            <p style={{ fontSize: 16, color: "rgba(0,0,0,0.65)", lineHeight: 1.8, marginBottom: 20 }}>Firm Found Schools was established in 2010 on a Christian foundation with a bold vision: to provide holistic education and care that develops every dimension of a child — not just academic performance.</p>
            <p style={{ fontSize: 16, color: "rgba(0,0,0,0.65)", lineHeight: 1.8, marginBottom: 20 }}>The school began at Bugonga, Entebbe, and grew to open the Katabi Campus in Division A of Entebbe Municipality — bringing quality Christian education closer to families in the Katabi area.</p>
            <p style={{ fontSize: 16, color: "rgba(0,0,0,0.65)", lineHeight: 1.8 }}>Today, both campuses operate under one unified brand, sharing the same values, curriculum and commitment to being a &ldquo;home away from home&rdquo; for every child enrolled.</p>
          </div>
          <div style={{ background: "var(--forest)", borderRadius: 16, padding: "40px 36px", color: "var(--white)" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, marginBottom: 28, color: "var(--gold)" }}>School at a Glance</h3>
            {[["Founded","2010"],["Type","Private Christian Co-educational"],["Levels","Daycare, Kindergarten, P1–P7"],["Campuses","Bugonga & Katabi, Entebbe"],["Registration","Ministry of Education & Sports, Uganda"],["Schedule","Day & Boarding"],["Hours","Opens 7:00 AM Mon–Fri"]].map(([k,v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: 14, gap: 16 }}>
                <span style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-display)", fontWeight: 600, flexShrink: 0 }}>{k}</span>
                <span style={{ color: "var(--white)", textAlign: "right" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "80px 5vw", background: "var(--mist)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 32 }}>
            <div style={{ background: "var(--gold)", borderRadius: 12, padding: "44px 40px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16, color: "var(--forest)" }}>Our Mission</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "var(--ink)", marginBottom: 16 }}>Holistic Education & Care</h3>
              <p style={{ fontSize: 15, color: "rgba(0,0,0,0.7)", lineHeight: 1.7 }}>We believe in provision of holistic education and care where every child&apos;s intellectual, emotional, social, physical, creative and spiritual potentials are developed.</p>
            </div>
            <div style={{ background: "var(--forest)", borderRadius: 12, padding: "44px 40px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16, color: "var(--gold)" }}>Our Vision</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 26, color: "var(--white)", marginBottom: 16 }}>Conscious Community Leaders</h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>Helping individuals live more consciously within and in the community — helping children be the most they can be, for God, family and nation.</p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: "80px 5vw", background: "var(--white)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label">Core Values</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 48, color: "var(--ink)" }}>What We Stand For</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
            {[["🙏","God Fearing","var(--forest)","Faith anchors everything — from curriculum to community culture."],["⚖️","Integrity","var(--forest-mid)","Honesty and transparency in all relationships with children, staff and families."],["🤝","Responsibility","var(--copper)","Every child learns accountability — to themselves, their community and God."],["⭐","Customer Delight","var(--gold-dark)","Families deserve more than expectations — we aim to genuinely surprise and delight."]].map(([icon,value,color,desc]) => (
              <div key={value} className="card-hover" style={{ padding: "36px 28px", borderRadius: 12, background: "var(--mist)", borderBottom: `4px solid ${color}` }}>
                <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color, marginBottom: 10 }}>{value}</h3>
                <p style={{ fontSize: 14, color: "rgba(0,0,0,0.6)", lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section style={{ padding: "70px 5vw", background: "var(--ink)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(24px, 4vw, 44px)", color: "var(--white)", marginBottom: 16 }}>Ready to Be Part of This Story?</h2>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, marginBottom: 32 }}>Enrol your child at Firm Found Schools — Katabi Campus today.</p>
        <Link href="/contact" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, background: "var(--gold)", color: "var(--ink)", padding: "16px 36px", borderRadius: 4, textDecoration: "none", display: "inline-block" }}>Get in Touch →</Link>
      </section>
    </div>
  );
}
