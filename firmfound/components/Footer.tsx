import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: "var(--ink)", color: "var(--white)", fontFamily: "var(--font-body)" }}>
      <div style={{ background: "var(--gold)", height: 6 }} />
      <div style={{ padding: "60px 5vw 40px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 48 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, marginBottom: 8 }}>FIRM FOUND SCHOOLS</div>
          <div style={{ color: "var(--gold)", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>Katabi Campus · Est. 2010</div>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>A Christian-founded co-educational school nurturing the intellectual, emotional, social, physical, creative and spiritual potential of every child.</p>
        </div>
        <div>
          <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: 20, color: "var(--gold)", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>Quick Links</h4>
          {([["Home","/"],["About Us","/about"],["Academics","/academics"],["Activities","/activities"],["News & Events","/news"],["Contact","/contact"]] as [string,string][]).map(([label,href]) => (
            <div key={href} style={{ marginBottom: 10 }}>
              <Link href={href} style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: 14 }}>→ {label}</Link>
            </div>
          ))}
        </div>
        <div>
          <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: 20, color: "var(--gold)", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>Contact</h4>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 2.1 }}>
            <div>📞 <a href="tel:+256702555917" style={{ color: "inherit", textDecoration: "none" }}>+256 702 555917</a></div>
            <div>✉️ <a href="mailto:firmfoundschoolsug@gmail.com" style={{ color: "inherit", textDecoration: "none" }}>firmfoundschoolsug@gmail.com</a></div>
            <div>📍 Katabi Division, Entebbe Municipality</div>
            <div>🕐 Mon–Fri: 7:00 AM onwards</div>
          </div>
        </div>
        <div>
          <h4 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: 20, color: "var(--gold)", fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>Follow Us</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {([["Facebook","https://www.facebook.com/FirmFoundSchoolsEntebbe/","📘"],["TikTok","https://www.tiktok.com/@firmfoundschools_ebb","🎵"],["Twitter / X","https://twitter.com/firmfoundSchs","𝕏"],["YouTube","https://www.youtube.com/channel/UCncOQPYD_WFDemaZSHdjdvw","▶"]] as [string,string,string][]).map(([name,url,icon]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 10, color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: 14 }}>
                <span style={{ width: 28, height: 28, background: "rgba(255,255,255,0.08)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>{icon}</span>
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "20px 5vw", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>© {year} Firm Found Schools – Katabi Campus. All rights reserved.</p>
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--forest-light)", display: "inline-block" }} />
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Registered · Ministry of Education & Sports, Uganda</span>
        </div>
        <Link href="/admin" style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", textDecoration: "none" }}>Admin →</Link>
      </div>
    </footer>
  );
}
