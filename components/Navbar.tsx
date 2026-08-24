"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import styles from "./Navbar.module.css";

const APP_URL = "https://app.onemind.life";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.wrap} ${scrolled ? styles.scrolled : ""}`}>
      <span className={styles.progress} style={{ width: `${progress}%` }} aria-hidden />
      <div className={`container ${styles.bar}`}>
        <a href="/" aria-label="OneMind home">
          <Logo />
        </a>

        <nav className={styles.links} aria-label="Primary">
          <a href="#how-it-works" className={styles.link}>
            How It Works
          </a>
          <a href="#why-onemind" className={styles.link}>
            Why OneMind
          </a>
        </nav>

        <div className={styles.actions}>
          <a href="/c/GLOBAL" className={styles.chatLink}>
            Join the global chat →
          </a>
          <a href={APP_URL} className="btn btn-primary btn-sm">
            Try It Free
          </a>
          <button
            className={styles.menuBtn}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className={`${styles.mobilePanel} ${open ? styles.open : ""}`}>
        <div className={styles.mobilePanelInner}>
          <a href="#how-it-works" className={styles.mobileLink} onClick={() => setOpen(false)}>
            How It Works
          </a>
          <a href="#why-onemind" className={styles.mobileLink} onClick={() => setOpen(false)}>
            Why OneMind
          </a>
          <a href="/c/GLOBAL" className={styles.mobileLink} onClick={() => setOpen(false)}>
            Join the global chat →
          </a>
        </div>
      </div>
    </header>
  );
}
