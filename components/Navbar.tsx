"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { useIsMobile } from "@/lib/useIsMobile";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Activities", href: "/activities" },
  { label: "News & Events", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useIsMobile(768);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu when scrolling
  useEffect(() => {
    if (open && scrolled) {
      setOpen(false);
    }
  }, [scrolled, open]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(26, 92, 42, 0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(245,197,24,0.2)" : "none",
      }}
    >
      {/* Top announcement bar - hidden on mobile for better space utilization */}
      {!isMobile && (
        <div style={{ background: "var(--gold)", padding: "6px 0", overflow: "hidden" }}>
          <div className="animate-marquee" style={{ gap: "80px", display: "flex" }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} style={{ display: "flex", gap: "80px", whiteSpace: "nowrap" }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700, color: "var(--ink)" }}>
                  📞 +256 702 555917
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700, color: "var(--ink)" }}>
                  ✉️ firmfoundschoolsug@gmail.com
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700, color: "var(--ink)" }}>
                  📍 Katabi Division, Entebbe Municipality, Uganda
                </span>
                <span style={{ fontFamily: "var(--font-display)", fontSize: "12px", fontWeight: 700, color: "var(--ink)" }}>
                  🕐 Opens 7:00 AM Mon–Fri
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <nav style={{ padding: isMobile ? "0 3vw" : "0 5vw", display: "flex", alignItems: "center", justifyContent: "space-between", height: isMobile ? 60 : 70 }}>
        {/* Logo - responsive sizing */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: isMobile ? 8 : 12 }}>
          <div style={{
            width: isMobile ? 36 : 44, height: isMobile ? 36 : 44, borderRadius: "50%",
            background: "var(--gold)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: isMobile ? 14 : 18, color: "var(--forest)"
          }}>FF</div>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: isMobile ? 13 : 16, color: "var(--white)", lineHeight: 1.1 }}>
              FIRM FOUND
            </div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: isMobile ? 9 : 11, color: "var(--gold)", letterSpacing: isMobile ? 1 : 2, textTransform: "uppercase" }}>
              Katabi Campus
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div style={{ display: "flex", gap: isMobile ? 12 : 36, alignItems: "center" }} className="hidden md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 14,
                color: "rgba(255,255,255,0.85)",
                textDecoration: "none",
                letterSpacing: 0.5,
                transition: "color 0.2s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseOut={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.85)")}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: 13,
              background: "var(--gold)",
              color: "var(--ink)",
              padding: "10px 20px",
              borderRadius: 4,
              textDecoration: "none",
              letterSpacing: 0.5,
              transition: "all 0.2s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Enrol Now →
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", color: "var(--white)", cursor: "pointer", padding: 8, display: "flex", alignItems: "center", justifyContent: "center" }}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu - optimized for mobile viewport */}
      {open && (
        <div style={{
          background: "var(--forest)",
          padding: "16px 3vw 20px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          borderTop: "2px solid var(--gold)",
          maxHeight: "calc(100vh - 60px)",
          overflowY: "auto",
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: 15,
                color: "var(--white)",
                textDecoration: "none",
                padding: "12px 0",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                transition: "color 0.2s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseOut={(e) => (e.currentTarget.style.color = "var(--white)")}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            style={{
              background: "var(--gold)",
              color: "var(--ink)",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              padding: "14px 20px",
              borderRadius: 4,
              textDecoration: "none",
              textAlign: "center",
              marginTop: 8,
              transition: "all 0.2s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
            onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Enrol Now →
          </Link>
        </div>
      )}
    </header>
  );
}
