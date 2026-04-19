"use client";
import { useState, useEffect } from "react";

// ─── Types ────────────────────────────────────
type Tab = "events" | "quotes" | "announcements" | "timetables" | "gallery" | "news";

interface Event { id: string; title: string; date: string; description: string; category: string; }
interface Quote { id: string; text: string; author: string; active: boolean; period: string; }
interface Announcement { id: string; title: string; body: string; urgent: boolean; expiresAt: string; }
interface NewsItem { id: string; title: string; body: string; publishedAt: string; imageUrl?: string; }
interface GalleryItem { id: string; url: string; caption: string; category: string; }
interface Timetable { id: string; grade: string; term: string; schedule: {day:string;subject:string;time:string;}[]; }

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "FirmFound2024!";

// ─── Colour helpers ───────────────────────────
const TAB_ICONS: Record<Tab, string> = { events: "📅", quotes: "💬", announcements: "📢", timetables: "🗓️", gallery: "🖼️", news: "📰" };

const inputStyle = {
  width: "100%", padding: "10px 14px",
  border: "1.5px solid rgba(0,0,0,0.12)", borderRadius: 7, fontSize: 14,
  fontFamily: "var(--font-body)", background: "#fff", outline: "none",
  marginBottom: 12,
};

const btnStyle = (bg = "var(--forest)", color = "#fff") => ({
  padding: "10px 20px", background: bg, color, border: "none",
  borderRadius: 6, fontFamily: "var(--font-display)", fontWeight: 700,
  fontSize: 13, cursor: "pointer",
});

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwErr, setPwErr] = useState(false);
  const [tab, setTab] = useState<Tab>("events");
  const [toast, setToast] = useState("");

  // Data stores (in-memory; swap for Firestore calls)
  const [events, setEvents] = useState<Event[]>([
    { id: "1", title: "Cultural Day 2024", date: "2024-08-09", description: "Celebrating cultural diversity.", category: "cultural" },
    { id: "2", title: "End of Term Thanksgiving", date: "2025-04-30", description: "Giving thanks for the term.", category: "spiritual" },
    { id: "3", title: "Sports Gala", date: "2025-10-15", description: "Inter-class competitions.", category: "sports" },
  ]);
  const [quotes, setQuotes] = useState<Quote[]>([
    { id: "1", text: "We believe in helping an individual live more consciously within and in the community; helping children be the most they can be.", author: "Firm Found Schools Mission", active: true, period: "monthly" },
  ]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([
    { id: "1", title: "Term 2 Begins", body: "School reopens on February 10th. All pupils expected to report by 8 AM.", urgent: false, expiresAt: "2025-02-10" },
  ]);
  const [timetables, setTimetables] = useState<Timetable[]>([
    { id: "1", grade: "Primary 4", term: "Term 1 2025", schedule: [{ day: "Monday", subject: "Mathematics", time: "7:30 AM" }, { day: "Monday", subject: "English", time: "8:15 AM" }] },
  ]);
  const [gallery, setGallery] = useState<GalleryItem[]>([
    { id: "1", url: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400", caption: "Learning in action", category: "academics" },
  ]);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([
    { id: "1", title: "Cultural Day 2024 Recap", body: "A wonderful day of cultural celebration at Katabi Campus.", publishedAt: "2024-08-10" },
  ]);

  // New item forms
  const [newEvent, setNewEvent] = useState({ title: "", date: "", description: "", category: "cultural" });
  const [newQuote, setNewQuote] = useState({ text: "", author: "", period: "monthly" });
  const [newAnn, setNewAnn] = useState({ title: "", body: "", urgent: false, expiresAt: "" });
  const [newGallery, setNewGallery] = useState({ url: "", caption: "", category: "general" });
  const [newNews, setNewNews] = useState({ title: "", body: "", publishedAt: "", imageUrl: "" });

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const login = () => {
    if (pw === ADMIN_PASSWORD) { setAuthed(true); setPwErr(false); }
    else { setPwErr(true); }
  };

  const addEvent = () => {
    if (!newEvent.title || !newEvent.date) return;
    setEvents([...events, { ...newEvent, id: Date.now().toString() }]);
    setNewEvent({ title: "", date: "", description: "", category: "cultural" });
    showToast("✅ Event added successfully!");
  };

  const delEvent = (id: string) => { setEvents(events.filter(e => e.id !== id)); showToast("🗑️ Event deleted."); };

  const addQuote = () => {
    if (!newQuote.text) return;
    setQuotes([...quotes, { ...newQuote, id: Date.now().toString(), active: false }]);
    setNewQuote({ text: "", author: "", period: "monthly" });
    showToast("✅ Quote added!");
  };

  const toggleQuote = (id: string) => setQuotes(quotes.map(q => ({ ...q, active: q.id === id })));
  const delQuote = (id: string) => { setQuotes(quotes.filter(q => q.id !== id)); showToast("🗑️ Quote deleted."); };

  const addAnn = () => {
    if (!newAnn.title) return;
    setAnnouncements([...announcements, { ...newAnn, id: Date.now().toString() }]);
    setNewAnn({ title: "", body: "", urgent: false, expiresAt: "" });
    showToast("✅ Announcement posted!");
  };

  const delAnn = (id: string) => { setAnnouncements(announcements.filter(a => a.id !== id)); showToast("🗑️ Announcement removed."); };

  const addGalleryItem = () => {
    if (!newGallery.url) return;
    setGallery([...gallery, { ...newGallery, id: Date.now().toString() }]);
    setNewGallery({ url: "", caption: "", category: "general" });
    showToast("✅ Photo added to gallery!");
  };

  const delGallery = (id: string) => { setGallery(gallery.filter(g => g.id !== id)); showToast("🗑️ Photo removed."); };

  const addNews = () => {
    if (!newNews.title) return;
    setNewsItems([...newsItems, { ...newNews, id: Date.now().toString() }]);
    setNewNews({ title: "", body: "", publishedAt: "", imageUrl: "" });
    showToast("✅ News post published!");
  };

  const delNews = (id: string) => { setNewsItems(newsItems.filter(n => n.id !== id)); showToast("🗑️ Post removed."); };

  // ── Login Screen ─────────────────────────────
  if (!authed) return (
    <div style={{ minHeight: "100vh", background: "var(--forest)", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 20px" }}>
      <div style={{ background: "var(--white)", borderRadius: 16, padding: "52px 44px", width: "100%", maxWidth: 400, boxShadow: "0 40px 100px rgba(0,0,0,0.25)" }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--forest)", margin: "0 auto 16px" }}>FF</div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--ink)" }}>Admin Login</h1>
          <p style={{ color: "rgba(0,0,0,0.5)", fontSize: 13, marginTop: 6 }}>Firm Found Schools · Katabi CMS</p>
        </div>
        <label style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--ink)", display: "block", marginBottom: 8 }}>Password</label>
        <input
          type="password" value={pw} placeholder="Enter admin password"
          onChange={e => { setPw(e.target.value); setPwErr(false); }}
          onKeyDown={e => e.key === "Enter" && login()}
          style={{ ...inputStyle, border: pwErr ? "1.5px solid red" : "1.5px solid rgba(0,0,0,0.15)", marginBottom: pwErr ? 6 : 20 }}
        />
        {pwErr && <p style={{ color: "red", fontSize: 13, marginBottom: 16 }}>Incorrect password. Try again.</p>}
        <button onClick={login} style={{ ...btnStyle(), width: "100%", padding: 14, fontSize: 15 }}>Login →</button>
        <p style={{ marginTop: 16, textAlign: "center", fontSize: 12, color: "rgba(0,0,0,0.35)" }}>Set NEXT_PUBLIC_ADMIN_PASSWORD in .env.local</p>
      </div>
    </div>
  );

  const TABS: Tab[] = ["events", "quotes", "announcements", "timetables", "gallery", "news"];

  return (
    <div style={{ minHeight: "100vh", background: "var(--mist)", paddingTop: 0 }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 20, right: 20, background: "var(--forest)", color: "var(--white)", padding: "12px 20px", borderRadius: 8, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, zIndex: 9999, boxShadow: "0 8px 30px rgba(0,0,0,0.2)" }}>{toast}</div>
      )}

      {/* Admin Nav */}
      <div style={{ background: "var(--forest)", padding: "0 5vw", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, borderBottom: "2px solid rgba(245,197,24,0.2)" }}>
        <div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: "var(--white)" }}>FF Admin</span>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(255,255,255,0.4)", marginLeft: 10 }}>Katabi CMS Dashboard</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a href="/" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13, color: "var(--gold)", textDecoration: "none" }}>← View Site</a>
          <button onClick={() => setAuthed(false)} style={{ ...btnStyle("rgba(255,255,255,0.1)", "var(--white)"), fontSize: 12, padding: "7px 14px" }}>Logout</button>
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid rgba(0,0,0,0.08)", padding: "0 5vw", display: "flex", gap: 0, overflowX: "auto" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "16px 22px", background: "none", border: "none", cursor: "pointer",
            fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13,
            color: tab === t ? "var(--forest)" : "rgba(0,0,0,0.45)",
            borderBottom: tab === t ? "3px solid var(--forest)" : "3px solid transparent",
            whiteSpace: "nowrap", transition: "color 0.2s",
          }}>
            {TAB_ICONS[t]} {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ padding: "36px 5vw", maxWidth: 1100, margin: "0 auto" }}>

        {/* ── EVENTS TAB ── */}
        {tab === "events" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, marginBottom: 24 }}>📅 School Events</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
              {/* Add Form */}
              <div style={{ background: "var(--white)", borderRadius: 12, padding: 28, boxShadow: "0 2px 16px rgba(0,0,0,0.07)", borderTop: "4px solid var(--gold)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20, color: "var(--forest)" }}>+ Add New Event</h3>
                <input style={inputStyle} placeholder="Event Title *" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} />
                <input style={inputStyle} type="date" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
                <textarea style={{ ...inputStyle, resize: "vertical", height: 80 }} placeholder="Description" value={newEvent.description} onChange={e => setNewEvent({ ...newEvent, description: e.target.value })} />
                <select style={inputStyle} value={newEvent.category} onChange={e => setNewEvent({ ...newEvent, category: e.target.value })}>
                  {["cultural", "sports", "academic", "spiritual", "other"].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <button onClick={addEvent} style={{ ...btnStyle(), width: "100%", padding: 12, marginTop: 4 }}>Add Event</button>
              </div>
              {/* Events List */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {events.map(ev => (
                  <div key={ev.id} style={{ background: "var(--white)", borderRadius: 10, padding: "18px 20px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: 10, fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--forest)", letterSpacing: 2, textTransform: "uppercase" }}>{ev.category} · {ev.date}</span>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, marginTop: 4 }}>{ev.title}</div>
                      <div style={{ fontSize: 13, color: "rgba(0,0,0,0.5)", marginTop: 4 }}>{ev.description}</div>
                    </div>
                    <button onClick={() => delEvent(ev.id)} style={{ ...btnStyle("#fee2e2", "#dc2626"), flexShrink: 0, fontSize: 12, padding: "6px 12px" }}>Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── QUOTES TAB ── */}
        {tab === "quotes" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, marginBottom: 6 }}>💬 Quotes</h2>
            <p style={{ color: "rgba(0,0,0,0.5)", fontSize: 14, marginBottom: 24 }}>Set one quote as <strong>Active</strong> — it displays on the website homepage automatically.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
              <div style={{ background: "var(--white)", borderRadius: 12, padding: 28, boxShadow: "0 2px 16px rgba(0,0,0,0.07)", borderTop: "4px solid var(--gold)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20, color: "var(--forest)" }}>+ Add New Quote</h3>
                <textarea style={{ ...inputStyle, resize: "vertical", height: 100 }} placeholder="Quote text *" value={newQuote.text} onChange={e => setNewQuote({ ...newQuote, text: e.target.value })} />
                <input style={inputStyle} placeholder="Author / Source" value={newQuote.author} onChange={e => setNewQuote({ ...newQuote, author: e.target.value })} />
                <select style={inputStyle} value={newQuote.period} onChange={e => setNewQuote({ ...newQuote, period: e.target.value })}>
                  <option value="weekly">Weekly Quote</option>
                  <option value="monthly">Monthly Quote</option>
                </select>
                <button onClick={addQuote} style={{ ...btnStyle(), width: "100%", padding: 12, marginTop: 4 }}>Add Quote</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {quotes.map(q => (
                  <div key={q.id} style={{ background: q.active ? "var(--forest-pale)" : "var(--white)", border: q.active ? "2px solid var(--forest)" : "1px solid rgba(0,0,0,0.08)", borderRadius: 10, padding: "18px 20px" }}>
                    {q.active && <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 10, letterSpacing: 2, color: "var(--forest)", textTransform: "uppercase", marginBottom: 8 }}>✅ ACTIVE — Showing on Website</div>}
                    <p style={{ fontSize: 14, fontStyle: "italic", color: "var(--ink)", marginBottom: 8 }}>"{q.text}"</p>
                    <p style={{ fontSize: 12, color: "rgba(0,0,0,0.5)", marginBottom: 14 }}>— {q.author} · {q.period}</p>
                    <div style={{ display: "flex", gap: 8 }}>
                      {!q.active && <button onClick={() => toggleQuote(q.id)} style={btnStyle()}>Set Active</button>}
                      <button onClick={() => delQuote(q.id)} style={btnStyle("#fee2e2", "#dc2626")}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── ANNOUNCEMENTS TAB ── */}
        {tab === "announcements" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, marginBottom: 6 }}>📢 Announcements</h2>
            <p style={{ color: "rgba(0,0,0,0.5)", fontSize: 14, marginBottom: 24 }}>Urgent announcements appear in a scrolling banner on the website homepage.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
              <div style={{ background: "var(--white)", borderRadius: 12, padding: 28, boxShadow: "0 2px 16px rgba(0,0,0,0.07)", borderTop: "4px solid var(--copper)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20, color: "var(--copper)" }}>+ New Announcement</h3>
                <input style={inputStyle} placeholder="Title *" value={newAnn.title} onChange={e => setNewAnn({ ...newAnn, title: e.target.value })} />
                <textarea style={{ ...inputStyle, resize: "vertical", height: 80 }} placeholder="Message body" value={newAnn.body} onChange={e => setNewAnn({ ...newAnn, body: e.target.value })} />
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <input type="checkbox" id="urgent" checked={newAnn.urgent} onChange={e => setNewAnn({ ...newAnn, urgent: e.target.checked })} />
                  <label htmlFor="urgent" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 13 }}>🔴 Mark as Urgent</label>
                </div>
                <input style={inputStyle} type="date" value={newAnn.expiresAt} onChange={e => setNewAnn({ ...newAnn, expiresAt: e.target.value })} title="Expiry Date" />
                <button onClick={addAnn} style={{ ...btnStyle("var(--copper)"), width: "100%", padding: 12, marginTop: 4 }}>Post Announcement</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {announcements.map(a => (
                  <div key={a.id} style={{ background: a.urgent ? "#fff5f5" : "var(--white)", border: a.urgent ? "2px solid #dc2626" : "1px solid rgba(0,0,0,0.08)", borderRadius: 10, padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>{a.urgent ? "🔴 " : "📢 "}{a.title}</div>
                      <div style={{ fontSize: 13, color: "rgba(0,0,0,0.55)", marginTop: 5 }}>{a.body}</div>
                      {a.expiresAt && <div style={{ fontSize: 11, color: "rgba(0,0,0,0.35)", marginTop: 6 }}>Expires: {a.expiresAt}</div>}
                    </div>
                    <button onClick={() => delAnn(a.id)} style={{ ...btnStyle("#fee2e2", "#dc2626"), fontSize: 12, padding: "6px 12px" }}>Remove</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TIMETABLES TAB ── */}
        {tab === "timetables" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, marginBottom: 6 }}>🗓️ Timetables</h2>
            <p style={{ color: "rgba(0,0,0,0.5)", fontSize: 14, marginBottom: 24 }}>Manage class timetables per grade and term. These display on the Academics page.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
              {timetables.map(t => (
                <div key={t.id} style={{ background: "var(--white)", borderRadius: 12, padding: 24, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", borderLeft: "4px solid var(--forest)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                    <div>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16 }}>{t.grade}</div>
                      <div style={{ fontSize: 12, color: "rgba(0,0,0,0.45)" }}>{t.term}</div>
                    </div>
                    <button onClick={() => setTimetables(timetables.filter(tt => tt.id !== t.id))} style={btnStyle("#fee2e2", "#dc2626")}>Delete</button>
                  </div>
                  {t.schedule.map((row, i) => (
                    <div key={i} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: "1px solid rgba(0,0,0,0.05)", fontSize: 13 }}>
                      <span style={{ color: "var(--forest)", fontWeight: 700, minWidth: 70 }}>{row.time}</span>
                      <span style={{ color: "rgba(0,0,0,0.6)", minWidth: 60 }}>{row.day}</span>
                      <span style={{ color: "var(--ink)", fontWeight: 500 }}>{row.subject}</span>
                    </div>
                  ))}
                </div>
              ))}
              <div style={{ background: "var(--white)", borderRadius: 12, padding: 24, boxShadow: "0 2px 16px rgba(0,0,0,0.06)", borderTop: "4px solid var(--gold)", borderStyle: "dashed", opacity: 0.7 }}>
                <p style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "rgba(0,0,0,0.5)", textAlign: "center", marginTop: 20 }}>Full timetable editor with row-by-row scheduling is available when connected to Firebase. Connect Firebase and reload to enable full editing.</p>
              </div>
            </div>
          </div>
        )}

        {/* ── GALLERY TAB ── */}
        {tab === "gallery" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, marginBottom: 24 }}>🖼️ Photo Gallery</h2>
            <div style={{ background: "var(--white)", borderRadius: 12, padding: 28, boxShadow: "0 2px 16px rgba(0,0,0,0.07)", marginBottom: 28, borderTop: "4px solid var(--gold)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20, color: "var(--forest)" }}>+ Add Photo</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
                <input style={inputStyle} placeholder="Image URL *" value={newGallery.url} onChange={e => setNewGallery({ ...newGallery, url: e.target.value })} />
                <input style={inputStyle} placeholder="Caption" value={newGallery.caption} onChange={e => setNewGallery({ ...newGallery, caption: e.target.value })} />
                <select style={inputStyle} value={newGallery.category} onChange={e => setNewGallery({ ...newGallery, category: e.target.value })}>
                  {["general","academics","sports","cultural","spiritual","events"].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <button onClick={addGalleryItem} style={{ ...btnStyle(), padding: 12, alignSelf: "start" }}>Add Photo</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 16 }}>
              {gallery.map(g => (
                <div key={g.id} style={{ borderRadius: 10, overflow: "hidden", background: "var(--white)", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
                  <img src={g.url} alt={g.caption} style={{ width: "100%", height: 140, objectFit: "cover" }} onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/200x140?text=Image"; }} />
                  <div style={{ padding: "10px 12px" }}>
                    <p style={{ fontSize: 12, color: "var(--ink)", fontWeight: 500, marginBottom: 8 }}>{g.caption}</p>
                    <button onClick={() => delGallery(g.id)} style={{ ...btnStyle("#fee2e2", "#dc2626"), fontSize: 11, padding: "4px 10px" }}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── NEWS TAB ── */}
        {tab === "news" && (
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, marginBottom: 24 }}>📰 News Posts</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
              <div style={{ background: "var(--white)", borderRadius: 12, padding: 28, boxShadow: "0 2px 16px rgba(0,0,0,0.07)", borderTop: "4px solid var(--forest)" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20, color: "var(--forest)" }}>+ New Post</h3>
                <input style={inputStyle} placeholder="Headline *" value={newNews.title} onChange={e => setNewNews({ ...newNews, title: e.target.value })} />
                <textarea style={{ ...inputStyle, resize: "vertical", height: 100 }} placeholder="Content *" value={newNews.body} onChange={e => setNewNews({ ...newNews, body: e.target.value })} />
                <input style={inputStyle} placeholder="Image URL (optional)" value={newNews.imageUrl} onChange={e => setNewNews({ ...newNews, imageUrl: e.target.value })} />
                <input style={inputStyle} type="date" value={newNews.publishedAt} onChange={e => setNewNews({ ...newNews, publishedAt: e.target.value })} />
                <button onClick={addNews} style={{ ...btnStyle(), width: "100%", padding: 12, marginTop: 4 }}>Publish</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {newsItems.map(n => (
                  <div key={n.id} style={{ background: "var(--white)", borderRadius: 10, padding: "18px 20px", boxShadow: "0 1px 8px rgba(0,0,0,0.06)", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>{n.title}</div>
                      <div style={{ fontSize: 13, color: "rgba(0,0,0,0.5)", marginTop: 4 }}>{n.body.slice(0, 80)}...</div>
                      <div style={{ fontSize: 11, color: "rgba(0,0,0,0.35)", marginTop: 4 }}>{n.publishedAt}</div>
                    </div>
                    <button onClick={() => delNews(n.id)} style={{ ...btnStyle("#fee2e2", "#dc2626"), fontSize: 12, padding: "6px 12px" }}>Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
