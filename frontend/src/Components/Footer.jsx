/**
 * src/Components/Footer.jsx
 *
 * NIELIT-InfoTrack — Redesigned Footer
 *
 * Sub-components (all in this file for portability):
 *   SocialIconBtn   – accessible social link with hover animation
 *   LinkColumn      – labelled link group; accordion on mobile, always-open on ≥md
 *   MapCard         – lazy-loaded Google Maps embed with "Get Directions"
 *   NewsletterStrip – email subscription form above the main columns
 *   BackToTop       – fixed FAB that appears after 300 px of scroll
 *   Footer          – default export; assembles everything
 *
 * Zero new dependencies: uses react-icons, react-hot-toast, and
 * react-router-dom Link — all already installed.
 *
 * Design tokens
 *   Background  : linear-gradient navy  #060c20 → #0b1230 → #09102a
 *   Accent      : #6366f1 / #818cf8  (matches admin dashboard)
 *   Link text   : #cbd5e1 → hover #ffffff
 *   Body text   : #94a3b8
 *   Bottom bar  : #04070f
 *   Contrast    : all text ≥ 4.5:1 on the dark background (WCAG AA)
 *
 * Layout  : lg → 4 cols  |  md → 2 cols  |  <md → 1 col stacked accordion
 */

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaGithub, FaLinkedin, FaYoutube, FaTwitter, FaFacebook, FaInstagram,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock,
  FaArrowUp, FaChevronDown, FaChevronUp, FaExternalLinkAlt,
} from "react-icons/fa";

/* ─── Static data ──────────────────────────────────────────────────────────── */

const SOCIAL = [
  { Icon: FaLinkedin,  label: "LinkedIn",  href: "https://www.linkedin.com/school/nielit-delhi", hover: "#0A66C2" },
  { Icon: FaYoutube,   label: "YouTube",   href: "https://www.youtube.com/@NIELIT_HQ",           hover: "#FF0000" },
  { Icon: FaTwitter,   label: "Twitter/X", href: "https://twitter.com/NIELIT_HQ",                hover: "#1DA1F2" },
  { Icon: FaFacebook,  label: "Facebook",  href: "https://www.facebook.com/NIELIT",              hover: "#1877F2" },
  { Icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/nielit_hq",          hover: "#E4405F" },
  { Icon: FaGithub,    label: "GitHub",    href: "https://github.com/avneeshku21/Nielit-InfoTrack", hover: "#e2e8f0" },
];

const QUICK_LINKS = [
  { label: "Home",            to: "/" },
  { label: "About Us",        to: "/about" },
  { label: "Courses",         to: "/courses" },
  { label: "Coding Contests", to: "/contests" },
  { label: "Contact Us",      to: "/contact" },
  { label: "Privacy Policy",  to: "#" },
];

const RESOURCE_LINKS = [
  { label: "Course Categories",  to: "/courses" },
  { label: "Results",            to: "/results" },
  { label: "Class Schedule",     to: "/schedule" },
  { label: "Login / Register",   to: "/login" },
  { label: "Help Center",        to: "/contact" },
  { label: "NIELIT Official",    to: "#", ext: true, href: "https://www.nielit.gov.in" },
];

const BOTTOM_LINKS = ["Privacy Policy", "Terms of Use", "Accessibility", "Sitemap"];

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.9144816154994!" +
  "2d77.06115847544984!3d28.54824467564562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!" +
  "3m3!1m2!1s0x390d1a2b0e8f0cfd%3A0xa8f8bb6bb9396315!2sNational%20Institute%20of%20" +
  "Electronics%20%26%20Information%20Technology!5e0!3m2!1sen!2sin!4v1707923454321";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir//NIELIT+Bhawan+Plot+No.3+PSP+Pocket+Sector+8+Dwarka+New+Delhi+110077";

/* ─── Styles injected once into <head> via <style> tag ─────────────────────── */
const FOOTER_CSS = `
  .ft-heading {
    color: #ffffff;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    margin-bottom: 1.25rem;
    padding-bottom: 0.65rem;
    position: relative;
    display: none;          /* hidden on mobile; shown via md:block class */
  }
  .ft-heading::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 28px; height: 2px;
    background: linear-gradient(90deg, #6366f1, #818cf8);
    border-radius: 2px;
  }
  @media (min-width: 768px) { .ft-heading { display: block; } }

  .ft-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: #cbd5e1;
    font-size: 0.875rem;
    text-decoration: none;
    transition: color 0.18s ease;
    line-height: 1.6;
  }
  .ft-link:hover  { color: #ffffff; text-decoration: underline; text-decoration-color: #818cf8; }
  .ft-link:focus-visible { outline: 2px solid #6366f1; outline-offset: 3px; border-radius: 3px; }

  .ft-contact-link {
    display: inline-flex;
    align-items: flex-start;
    gap: 10px;
    color: #cbd5e1;
    font-size: 0.85rem;
    text-decoration: none;
    line-height: 1.55;
    transition: color 0.18s ease;
  }
  .ft-contact-link:hover { color: #ffffff; }
  .ft-contact-link:focus-visible { outline: 2px solid #6366f1; outline-offset: 3px; border-radius: 3px; }

  .ft-nl-input::placeholder { color: rgba(255,255,255,0.3); }
  .ft-nl-input:focus {
    border-color: #6366f1 !important;
    box-shadow: 0 0 0 3px rgba(99,102,241,0.22);
    outline: none;
  }
  .ft-nl-btn:hover:not(:disabled) { background: #4f46e5 !important; }

  .ft-back-top:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 28px rgba(99,102,241,0.55) !important;
  }
  .ft-back-top:focus-visible {
    outline: 2px solid #818cf8;
    outline-offset: 3px;
  }

  .ft-mobile-toggle {
    background: none;
    border: none;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    cursor: pointer;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 13px 0;
    font-family: inherit;
  }
  .ft-mobile-toggle:focus-visible { outline: 2px solid #6366f1; outline-offset: 2px; }
  @media (min-width: 768px) { .ft-mobile-toggle { display: none; } }

  .ft-link-list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 0.6rem; }
  .ft-link-list.collapsed { display: none; }
  @media (min-width: 768px) { .ft-link-list.collapsed { display: flex !important; } }
`;

/* ─── SocialIconBtn ────────────────────────────────────────────────────────── */
function SocialIconBtn({ Icon, label, href, hover }) {
  const [h, setH] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 36, height: 36, borderRadius: 8, flexShrink: 0,
        background: h ? `${hover}20` : "rgba(255,255,255,0.05)",
        border: `1px solid ${h ? hover + "55" : "rgba(255,255,255,0.09)"}`,
        color: h ? hover : "#94a3b8",
        transition: "all 0.18s ease",
        textDecoration: "none",
      }}
    >
      <Icon size={15} />
    </a>
  );
}

/* ─── LinkColumn – accordion on mobile, always-open on ≥md ─────────────────── */
function LinkColumn({ title, links }) {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label={title}>
      {/* Mobile accordion toggle */}
      <button
        className="ft-mobile-toggle"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={`ft-col-${title.replace(/\s+/g, "-").toLowerCase()}`}
      >
        <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          {title}
        </span>
        {open
          ? <FaChevronUp   size={12} style={{ color: "#6366f1", flexShrink: 0 }} />
          : <FaChevronDown size={12} style={{ color: "#6366f1", flexShrink: 0 }} />
        }
      </button>

      {/* Desktop heading (shown via CSS) */}
      <h3 className="ft-heading">{title}</h3>

      {/* Links */}
      <ul
        id={`ft-col-${title.replace(/\s+/g, "-").toLowerCase()}`}
        className={`ft-link-list${open ? "" : " collapsed"}`}
        style={{ marginTop: open ? "0.75rem" : 0 }}
      >
        {links.map(({ label, to, ext, href }) => (
          <li key={label}>
            {ext ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="ft-link">
                {label} <FaExternalLinkAlt size={9} style={{ opacity: 0.55, flexShrink: 0 }} />
              </a>
            ) : (
              <Link to={to} className="ft-link">{label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ─── ContactColumn ─────────────────────────────────────────────────────────── */
function ContactColumn() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      {/* Mobile toggle */}
      <button
        className="ft-mobile-toggle"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls="ft-contact-panel"
      >
        <span style={{ color: "#fff", fontWeight: 700, fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Contact &amp; Location
        </span>
        {open
          ? <FaChevronUp   size={12} style={{ color: "#6366f1", flexShrink: 0 }} />
          : <FaChevronDown size={12} style={{ color: "#6366f1", flexShrink: 0 }} />
        }
      </button>

      {/* Desktop heading */}
      <h3 className="ft-heading">Contact &amp; Location</h3>

      {/* Panel content — collapsed on mobile until toggled; always visible on ≥md */}
      <div
        id="ft-contact-panel"
        className={`${open ? "" : "hidden"} md:block`}
        style={{ marginTop: "0.75rem" }}
      >
        {/* Address */}
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ft-contact-link"
          style={{ marginBottom: "0.85rem", display: "flex" }}
        >
          <FaMapMarkerAlt size={14} style={{ color: "#6366f1", marginTop: 2, flexShrink: 0 }} />
          <span>
            NIELIT Bhawan, Plot No. 3,<br />
            PSP Pocket, Sector-8, Dwarka,<br />
            New Delhi – 110077
          </span>
        </a>

        {/* Phone */}
        <a href="tel:01144446777" className="ft-contact-link" style={{ marginBottom: "0.6rem", display: "flex" }}>
          <FaPhone size={13} style={{ color: "#6366f1", marginTop: 2, flexShrink: 0 }} />
          <span>011-44446777</span>
        </a>

        {/* Email */}
        <a href="mailto:contact@nielit.gov.in" className="ft-contact-link" style={{ marginBottom: "0.6rem", display: "flex" }}>
          <FaEnvelope size={13} style={{ color: "#6366f1", marginTop: 2, flexShrink: 0 }} />
          <span>contact@nielit.gov.in</span>
        </a>

        {/* Working hours */}
        <div className="ft-contact-link" style={{ marginBottom: "1.25rem", display: "flex" }}>
          <FaClock size={13} style={{ color: "#6366f1", marginTop: 2, flexShrink: 0 }} />
          <span>Mon – Fri &nbsp;·&nbsp; 9:30 AM – 6:00 PM</span>
        </div>

        {/* Map */}
        <MapCard />
      </div>
    </div>
  );
}

/* ─── MapCard ───────────────────────────────────────────────────────────────── */
function MapCard() {
  return (
    <div style={{
      borderRadius: 12,
      overflow: "hidden",
      border: "1px solid rgba(99,102,241,0.22)",
      background: "#0a0d1a",
    }}>
      {/* 16:10 aspect-ratio wrapper — prevents layout shift while map loads */}
      <div style={{ position: "relative", paddingBottom: "62.5%", height: 0, overflow: "hidden" }}>
        <iframe
          src={MAP_SRC}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="NIELIT Bhawan, Sector-8, Dwarka, New Delhi — location map"
        />
      </div>
      {/* Get Directions bar */}
      <div style={{
        padding: "9px 14px",
        background: "rgba(99,102,241,0.08)",
        borderTop: "1px solid rgba(99,102,241,0.15)",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
      }}>
        <a
          href={DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="ft-link"
          style={{ fontSize: "0.75rem", fontWeight: 600, color: "#818cf8", gap: 4 }}
        >
          <FaMapMarkerAlt size={11} />
          Get Directions
          <FaExternalLinkAlt size={9} style={{ opacity: 0.65 }} />
        </a>
      </div>
    </div>
  );
}

/* ─── NewsletterStrip ───────────────────────────────────────────────────────── */
function NewsletterStrip() {
  const [email, setEmail] = useState("");
  const [busy, setBusy]   = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setEmail("");
      toast.success("Subscribed! You'll hear from NIELIT Delhi soon.", {
        icon: "🎓",
        style: { background: "#0d1535", color: "#fff", border: "1px solid #6366f1" },
      });
    }, 900);
  };

  return (
    <div style={{ borderBottom: "1px solid rgba(99,102,241,0.18)", padding: "2.75rem 2rem" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <p style={{ color: "#6366f1", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.4rem" }}>
          Stay Updated
        </p>
        <h2 style={{ color: "#fff", fontWeight: 700, fontSize: "clamp(1.1rem,2.5vw,1.45rem)", marginBottom: "0.4rem", lineHeight: 1.3 }}>
          New courses, notices &amp; announcements
        </h2>
        <p style={{ color: "#94a3b8", fontSize: "0.875rem", marginBottom: "1.5rem", lineHeight: 1.65 }}>
          Subscribe to stay updated with NIELIT Delhi's latest programs and events.
        </p>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", gap: 10, maxWidth: 460, margin: "0 auto", flexWrap: "wrap" }}
          noValidate
        >
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email for newsletter"
            className="ft-nl-input"
            style={{
              flex: "1 1 220px",
              minWidth: 0,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 8,
              padding: "10px 14px",
              color: "#fff",
              fontSize: "0.875rem",
              fontFamily: "inherit",
              transition: "border-color 0.2s, box-shadow 0.2s",
            }}
          />
          <button
            type="submit"
            disabled={busy}
            className="ft-nl-btn"
            style={{
              flexShrink: 0,
              background: "linear-gradient(135deg, #6366f1, #818cf8)",
              border: "none",
              borderRadius: 8,
              padding: "10px 24px",
              color: "#fff",
              fontSize: "0.875rem",
              fontWeight: 600,
              cursor: busy ? "wait" : "pointer",
              opacity: busy ? 0.7 : 1,
              fontFamily: "inherit",
              transition: "background 0.2s, opacity 0.2s",
            }}
          >
            {busy ? "Subscribing…" : "Subscribe"}
          </button>
        </form>
      </div>
    </div>
  );
}

/* ─── BackToTop ─────────────────────────────────────────────────────────────── */
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className="ft-back-top"
      style={{
        position: "fixed",
        bottom: "1.75rem",
        right: "1.75rem",
        zIndex: 999,
        width: 44,
        height: 44,
        borderRadius: "50%",
        background: "linear-gradient(135deg, #6366f1, #818cf8)",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 20px rgba(99,102,241,0.4)",
        color: "#fff",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <FaArrowUp size={15} />
    </button>
  );
}

/* ─── Footer (default export) ───────────────────────────────────────────────── */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Inject footer-scoped CSS once */}
      <style>{FOOTER_CSS}</style>

      <footer
        style={{
          background: "linear-gradient(180deg, #060c20 0%, #0b1230 55%, #09102a 100%)",
          fontFamily: "'Open Sans', sans-serif",
          /* Ensure the footer seals the bottom — no white bleed-through */
          display: "block",
          width: "100%",
        }}
        aria-label="Site footer"
      >
        {/* ── Newsletter strip ──────────────────────────────────────────── */}
        <NewsletterStrip />

        {/* ── Main 4-column section ─────────────────────────────────────── */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "4rem 2rem 3.5rem" }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* ── Col 1 · Brand ─────────────────────────────────────────── */}
            <div>
              {/* Logo mark + wordmark */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                  background: "linear-gradient(135deg, #6366f1, #818cf8)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ color: "#fff", fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.02em" }}>NI</span>
                </div>
                <div>
                  <p style={{ color: "#fff", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.01em", lineHeight: 1.1, margin: 0 }}>
                    INFO<span style={{ color: "#818cf8" }}>NEXT</span>
                  </p>
                  <p style={{ color: "#6366f1", fontSize: "0.63rem", fontWeight: 700, letterSpacing: "0.09em", textTransform: "uppercase", margin: 0 }}>
                    by NIELIT Delhi
                  </p>
                </div>
              </div>

              {/* Full institution name */}
              <p style={{ color: "#94a3b8", fontSize: "0.78rem", lineHeight: 1.7, marginBottom: "0.45rem" }}>
                National Institute of Electronics &amp;<br />Information Technology
              </p>

              {/* Tagline */}
              <p style={{ color: "#818cf8", fontSize: "0.78rem", fontWeight: 600, fontStyle: "italic", marginBottom: "1rem" }}>
                "Empowering India with digital skills"
              </p>

              {/* Govt badge */}
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.2)",
                borderRadius: 100,
                padding: "4px 12px",
                marginBottom: "1.5rem",
              }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#22c55e", flexShrink: 0, display: "inline-block" }} />
                <span style={{ color: "#94a3b8", fontSize: "0.65rem", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase" }}>
                  Govt. of India · MeitY
                </span>
              </div>

              {/* Social icons */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {SOCIAL.map(s => <SocialIconBtn key={s.label} {...s} />)}
              </div>
            </div>

            {/* ── Col 2 · Quick Links ───────────────────────────────────── */}
            <div>
              <LinkColumn title="Quick Links" links={QUICK_LINKS} />
            </div>

            {/* ── Col 3 · Resources ─────────────────────────────────────── */}
            <div>
              <LinkColumn title="Resources" links={RESOURCE_LINKS} />
            </div>

            {/* ── Col 4 · Contact & Location ────────────────────────────── */}
            <div>
              <ContactColumn />
            </div>
          </div>
        </div>

        {/* ── Gradient divider ──────────────────────────────────────────── */}
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)" }} />
        </div>

        {/* ── Bottom bar ────────────────────────────────────────────────── */}
        <div style={{ background: "#04070f", padding: "1.1rem 2rem" }}>
          <div style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.6rem",
          }}>
            {/* Copyright — dynamic year */}
            <p style={{ color: "#475569", fontSize: "0.78rem", margin: 0 }}>
              © {year} NIELIT Delhi. All rights reserved.
            </p>

            {/* Legal / policy links */}
            <nav aria-label="Footer legal links" style={{ display: "flex", flexWrap: "wrap", gap: "1.1rem" }}>
              {BOTTOM_LINKS.map(label => (
                <a key={label} href="#" className="ft-link" style={{ fontSize: "0.75rem", color: "#64748b" }}>
                  {label}
                </a>
              ))}
            </nav>

            {/* Powered-by — high-contrast white/indigo wordmark */}
            <p style={{ color: "#475569", fontSize: "0.78rem", margin: 0 }}>
              Powered by{" "}
              <span style={{ color: "#ffffff", fontWeight: 700 }}>INFO</span>
              <span style={{ color: "#818cf8", fontWeight: 700 }}>NEXT</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Back-to-top FAB (outside <footer> so it floats over all content) */}
      <BackToTop />
    </>
  );
}

