"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:firmfoundschoolsug@gmail.com?subject=${encodeURIComponent(form.subject || "Enquiry from Website")}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`)}`;
    window.location.href = mailto;
    setSent(true);
  };

  return (
    <div style={{ paddingTop: 100 }}>
      <section style={{ padding: "80px 5vw 60px", background: "var(--gold)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -80, bottom: -80, width: 400, height: 400, borderRadius: "50%", background: "rgba(26,92,42,0.08)" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <span className="section-label" style={{ color: "var(--forest)" }}>Reach Out</span>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(36px, 6vw, 72px)", color: "var(--ink)", lineHeight: 1.05 }}>Get in <span style={{ color: "var(--forest)" }}>Touch</span></h1>
          <p style={{ color: "rgba(0,0,0,0.65)", fontSize: 18, maxWidth: 540, lineHeight: 1.7, marginTop: 20 }}>Whether you&apos;re enquiring about admission, have a question, or want to book a campus tour — we&apos;d love to hear from you.</p>
        </div>
      </section>

      <section style={{ padding: "80px 5vw", background: "var(--white)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64 }}>
          {/* Contact Info */}
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, color: "var(--ink)", marginBottom: 32 }}>Katabi Campus</h2>
            {[
              { icon: "📞", label: "Phone", value: "+256 702 555917", href: "tel:+256702555917" },
              { icon: "✉️", label: "Email", value: "firmfoundschoolsug@gmail.com", href: "mailto:firmfoundschoolsug@gmail.com" },
              { icon: "📍", label: "Location", value: "Katabi Division, Entebbe Municipality\nWakiso District, Uganda", href: null },
              { icon: "🕐", label: "Hours", value: "Monday – Friday: 7:00 AM onwards\nSaturday: Admin only", href: null },
            ].map((item) => (
              <div key={item.label} style={{ display: "flex", gap: 16, marginBottom: 28 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--forest-pale)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: 4 }}>{item.label}</div>
                  {item.href ? (
                    <a href={item.href} style={{ fontSize: 15, color: "var(--forest)", fontWeight: 600, textDecoration: "none" }}>{item.value}</a>
                  ) : (
                    <p style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.5, whiteSpace: "pre-line" }}>{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Google Maps embed */}
            <div style={{ marginTop: 24, borderRadius: 12, overflow: "hidden", height: 240, border: "2px solid var(--forest-pale)" }}>
              <iframe
                src="https://maps.google.com/maps?q=FIRM+FOUND+SCHOOLS+KATABI+CAMPUS+Entebbe+Uganda&output=embed"
                width="100%" height="240" frameBorder="0" style={{ border: 0 }} allowFullScreen loading="lazy"
                title="Firm Found Schools Katabi Campus Map"
              />
            </div>

            {/* Socials */}
            <div style={{ marginTop: 28 }}>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "rgba(0,0,0,0.4)", marginBottom: 12 }}>Follow Us</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {[["FB","https://www.facebook.com/FirmFoundSchoolsEntebbe/"],["TikTok","https://www.tiktok.com/@firmfoundschools_ebb"],["𝕏","https://twitter.com/firmfoundSchs"],["YT","https://www.youtube.com/channel/UCncOQPYD_WFDemaZSHdjdvw"]].map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, color: "var(--white)", background: "var(--forest)", padding: "8px 16px", borderRadius: 4, textDecoration: "none" }}>{name}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, color: "var(--ink)", marginBottom: 8 }}>Send an Enquiry</h2>
            <p style={{ color: "rgba(0,0,0,0.5)", fontSize: 14, marginBottom: 32 }}>Fill in the form and your default email app will open with your message ready to send.</p>
            {sent ? (
              <div style={{ background: "var(--forest-pale)", border: "2px solid var(--forest)", borderRadius: 12, padding: "32px", textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "var(--forest)", marginBottom: 8 }}>Your email app is ready!</h3>
                <p style={{ color: "rgba(0,0,0,0.6)", fontSize: 14 }}>Complete the send from your email client. We typically respond within one business day.</p>
              </div>
            ) : (
              <form onSubmit={handle}>
                {[
                  { key: "name", label: "Full Name", type: "text", placeholder: "Your full name", required: true },
                  { key: "email", label: "Email Address", type: "email", placeholder: "your@email.com", required: true },
                  { key: "phone", label: "Phone Number", type: "tel", placeholder: "+256 7XX XXX XXX", required: false },
                  { key: "subject", label: "Subject", type: "text", placeholder: "e.g. Admission Enquiry", required: true },
                ].map(({ key, label, type, placeholder, required }) => (
                  <div key={key} style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 8, color: "var(--ink)" }}>{label}{required && <span style={{ color: "var(--copper)" }}> *</span>}</label>
                    <input
                      type={type} placeholder={placeholder} required={required}
                      value={(form as any)[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      style={{ width: "100%", padding: "12px 16px", border: "2px solid rgba(0,0,0,0.1)", borderRadius: 8, fontSize: 15, fontFamily: "var(--font-body)", outline: "none", transition: "border 0.2s", background: "var(--mist)" }}
                      onFocus={(e) => (e.target.style.border = "2px solid var(--forest)")}
                      onBlur={(e) => (e.target.style.border = "2px solid rgba(0,0,0,0.1)")}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 28 }}>
                  <label style={{ display: "block", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, marginBottom: 8, color: "var(--ink)" }}>Message <span style={{ color: "var(--copper)" }}>*</span></label>
                  <textarea
                    required rows={5} placeholder="Write your message here..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ width: "100%", padding: "12px 16px", border: "2px solid rgba(0,0,0,0.1)", borderRadius: 8, fontSize: 15, fontFamily: "var(--font-body)", outline: "none", resize: "vertical", background: "var(--mist)", transition: "border 0.2s" }}
                    onFocus={(e) => (e.target.style.border = "2px solid var(--forest)")}
                    onBlur={(e) => (e.target.style.border = "2px solid rgba(0,0,0,0.1)")}
                  />
                </div>
                <button type="submit" style={{ width: "100%", padding: "16px", background: "var(--forest)", color: "var(--white)", border: "none", borderRadius: 8, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, cursor: "pointer", transition: "opacity 0.2s" }}>
                  Send Enquiry →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
