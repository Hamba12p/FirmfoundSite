import Link from "next/link";

const SAMPLE_EVENTS = [
  { id: "1", title: "Cultural Day 2024 – Appreciating Cultural Diversity", date: "2024-08-09", description: "Our annual Cultural Day brought the community together in a vibrant celebration of Uganda's rich cultural heritage, featuring traditional dances, attire, food and music. The event was livestreamed on YouTube.", category: "cultural" },
  { id: "2", title: "End of Term Thanksgiving Service", date: "2025-04-30", description: "A spiritual gathering to give thanks to God for the term's blessings, achievements and safe passage of all learners and staff.", category: "spiritual" },
  { id: "3", title: "Sports Gala & Athletics Day", date: "2025-10-15", description: "Inter-class sports competitions across basketball, football and athletics — celebrating physical excellence and team spirit.", category: "sports" },
  { id: "4", title: "Parents' Open Day", date: "2025-09-20", description: "Families invited to tour the campus, meet class teachers, and receive comprehensive progress reports on their children.", category: "academic" },
  { id: "5", title: "Uganda Independence Day Celebrations", date: "2025-10-09", description: "School-wide celebrations marking Uganda's Independence Day with patriotic songs, performances and civic education activities.", category: "cultural" },
  { id: "6", title: "Primary Leaving Examination (PLE) Preparations", date: "2025-10-20", description: "Intensive revision programme for Primary 7 candidates, supported by experienced teachers and structured study plans.", category: "academic" },
];

const catColors: Record<string, string> = { cultural: "var(--copper)", sports: "var(--gold-dark)", spiritual: "var(--forest)", academic: "var(--forest-mid)", other: "var(--slate)" };

export default function NewsPage() {
  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 5vw 60px", background: "var(--forest)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -80, top: -80, width: 450, height: 450, borderRadius: "50%", border: "1px solid rgba(245,197,24,0.12)" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label" style={{ color: "rgba(255,255,255,0.5)" }}>Stay Informed</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(36px, 6vw, 72px)", color: "var(--white)", lineHeight: 1.05 }}>News & <span style={{ color: "var(--gold)" }}>Events</span></h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 18, maxWidth: 520, lineHeight: 1.7, marginTop: 20 }}>Stay up to date with everything happening at Firm Found Schools, Katabi Campus — events, achievements and community news.</p>
        </div>
      </section>

      {/* CMS Notice */}
      <div style={{ background: "var(--gold-light)", borderLeft: "4px solid var(--gold-dark)", padding: "16px 5vw", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 20 }}>📢</span>
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "var(--ink)" }}>Events are managed and updated in real-time by school administration. <Link href="/admin" style={{ color: "var(--forest)", textDecoration: "underline" }}>Admin Login →</Link></p>
      </div>

      {/* Events Grid */}
      <section style={{ padding: "80px 5vw", background: "var(--mist)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 28 }}>
            {SAMPLE_EVENTS.map((event) => {
              const color = catColors[event.category] || "var(--forest)";
              return (
                <div key={event.id} className="card-hover" style={{ background: "var(--white)", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 20px rgba(0,0,0,0.06)" }}>
                  <div style={{ height: 6, background: color }} />
                  <div style={{ padding: "28px 28px 32px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color, background: `${color}18`, padding: "4px 10px", borderRadius: 3 }}>{event.category}</span>
                      <span style={{ fontFamily: "var(--font-display)", fontSize: 12, color: "rgba(0,0,0,0.4)", fontWeight: 600 }}>{new Date(event.date).toLocaleDateString("en-UG", { month: "short", day: "numeric", year: "numeric" })}</span>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "var(--ink)", lineHeight: 1.3, marginBottom: 12 }}>{event.title}</h3>
                    <p style={{ fontSize: 14, color: "rgba(0,0,0,0.6)", lineHeight: 1.7 }}>{event.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Feed Prompt */}
      <section style={{ padding: "70px 5vw", background: "var(--ink)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(22px, 3vw, 36px)", color: "var(--white)", marginBottom: 16 }}>Follow Us for Live Updates</h2>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 15, marginBottom: 32 }}>Daily moments from school life posted on our social channels.</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          {[["📘 Facebook","https://www.facebook.com/FirmFoundSchoolsEntebbe/","var(--forest)"],["🎵 TikTok","https://www.tiktok.com/@firmfoundschools_ebb","var(--forest-mid)"],["▶ YouTube","https://www.youtube.com/channel/UCncOQPYD_WFDemaZSHdjdvw","var(--copper)"],["𝕏 Twitter","https://twitter.com/firmfoundSchs","rgba(255,255,255,0.15)"]].map(([label, url, bg]) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--white)", background: bg, padding: "14px 24px", borderRadius: 4, textDecoration: "none" }}>{label}</a>
          ))}
        </div>
      </section>
    </div>
  );
}
