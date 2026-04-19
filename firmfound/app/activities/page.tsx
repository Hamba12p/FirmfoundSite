import Link from "next/link";
export default function ActivitiesPage() {
  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 5vw 60px", background: "var(--gold)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -60, bottom: -60, width: 400, height: 400, borderRadius: "50%", background: "rgba(26,92,42,0.1)" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label" style={{ color: "var(--forest)" }}>Life at Firm Found</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(36px, 6vw, 72px)", color: "var(--ink)", lineHeight: 1.05 }}>Beyond the <span style={{ color: "var(--forest)" }}>Classroom</span></h1>
          <p style={{ color: "rgba(0,0,0,0.65)", fontSize: 18, maxWidth: 560, lineHeight: 1.7, marginTop: 20 }}>From Cultural Days to sports, drama to devotion — we develop the whole child through a rich programme of co-curricular activities.</p>
        </div>
      </section>

      {/* Cultural Day Feature */}
      <section style={{ padding: "80px 5vw", background: "var(--white)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 56, alignItems: "center" }}>
            <div>
              <span className="section-label">Signature Event</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(28px, 4vw, 44px)", marginBottom: 16, color: "var(--ink)" }}>Cultural Day — <span style={{ color: "var(--copper)" }}>Appreciating Diversity</span></h2>
              <p style={{ fontSize: 16, color: "rgba(0,0,0,0.65)", lineHeight: 1.8, marginBottom: 20 }}>Our annual Cultural Day is the highlight of the school calendar — a joyful celebration where children explore and showcase Uganda&apos;s rich cultural heritage through dance, music, food, attire and storytelling.</p>
              <p style={{ fontSize: 16, color: "rgba(0,0,0,0.65)", lineHeight: 1.8, marginBottom: 28 }}>The 2024 Cultural Day, themed <strong>&ldquo;Appreciating Cultural Diversity&rdquo;</strong>, was livestreamed on our YouTube channel and drew enormous community participation and engagement.</p>
              <a href="https://www.youtube.com/watch?v=ymgY18WFLdc" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, background: "var(--copper)", color: "var(--white)", padding: "14px 28px", borderRadius: 4, textDecoration: "none", display: "inline-block" }}>Watch Cultural Day 2024 ▶</a>
            </div>
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.12)" }}>
              <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                <iframe src="https://www.youtube.com/embed/ymgY18WFLdc" title="Cultural Day 2024" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Grid */}
      <section style={{ padding: "80px 5vw", background: "var(--mist)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label">Co-Curricular Activities</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(26px, 4vw, 40px)", marginBottom: 48, color: "var(--ink)" }}>Something for Every Child</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
            {[
              { icon: "🏀", name: "Basketball", desc: "Our teams compete in uniform — yellow and green — fostering teamwork and discipline on the court.", cat: "Sports" },
              { icon: "⚽", name: "Football", desc: "Inter-class and inter-school football competitions build sportsmanship and physical fitness.", cat: "Sports" },
              { icon: "🎭", name: "Drama Club", desc: "Students develop confidence, creativity and communication through performance and storytelling.", cat: "Arts" },
              { icon: "🎵", name: "Music & Choir", desc: "Praise, worship and cultural music are integral to school life and spiritual formation.", cat: "Arts" },
              { icon: "🌍", name: "Cultural Performances", desc: "Traditional dances, costumes and stories from Uganda's diverse cultures are celebrated year-round.", cat: "Cultural" },
              { icon: "🙏", name: "Chapel & Devotion", desc: "Regular morning devotions, praise & worship sessions and faith-based activities ground the school community.", cat: "Spiritual" },
              { icon: "📖", name: "Library & Reading", desc: "Encouraging a love for books and independent learning from the earliest years.", cat: "Academic" },
              { icon: "💻", name: "ICT", desc: "Technology literacy is integrated into the upper primary curriculum to prepare children for a digital world.", cat: "Academic" },
            ].map((a) => {
              const catColors: Record<string, string> = { Sports: "var(--forest)", Arts: "var(--copper)", Cultural: "var(--gold-dark)", Spiritual: "var(--forest-mid)", Academic: "var(--forest)" };
              const c = catColors[a.cat];
              return (
                <div key={a.name} className="card-hover" style={{ background: "var(--white)", borderRadius: 12, padding: "28px 24px", boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{a.icon}</div>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 10, fontWeight: 700, letterSpacing: 2, color: c, textTransform: "uppercase" }}>{a.cat}</span>
                  <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: "var(--ink)", margin: "8px 0 10px" }}>{a.name}</h3>
                  <p style={{ fontSize: 13, color: "rgba(0,0,0,0.6)", lineHeight: 1.6 }}>{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Day / Boarding */}
      <section style={{ padding: "80px 5vw", background: "var(--forest)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32 }}>
          <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 12, padding: "40px 32px", borderTop: "4px solid var(--gold)" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🏡</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--gold)", marginBottom: 12 }}>A Home Away From Home</h3>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.7 }}>Our boarding programme offers children a safe, nurturing environment where they are supervised, cared for, and supported by dedicated staff who treat every child like family.</p>
          </div>
          <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 12, padding: "40px 32px", borderTop: "4px solid var(--forest-light)" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>📸</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--forest-light)", marginBottom: 12 }}>Follow Our Journey</h3>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: 20 }}>Stay updated with photos, videos and moments from school life across our social media platforms.</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {[["Facebook","https://www.facebook.com/FirmFoundSchoolsEntebbe/"],["TikTok","https://www.tiktok.com/@firmfoundschools_ebb"],["YouTube","https://www.youtube.com/channel/UCncOQPYD_WFDemaZSHdjdvw"]].map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, color: "var(--ink)", background: "var(--gold)", padding: "8px 14px", borderRadius: 4, textDecoration: "none" }}>{name}</a>
              ))}
            </div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: 12, padding: "40px 32px", borderTop: "4px solid var(--copper)" }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>🎪</div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--copper)", marginBottom: 12 }}>Open Days & Tours</h3>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: 20 }}>Interested parents are welcome to tour the Katabi Campus and see school life for themselves. Contact us to arrange a visit.</p>
            <Link href="/contact" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--white)", border: "2px solid rgba(255,255,255,0.3)", padding: "10px 20px", borderRadius: 4, textDecoration: "none", display: "inline-block" }}>Book a Visit →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
