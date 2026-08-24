"use client";

import styles from "./FinalCta.module.css";
import { useReveal } from "@/lib/useReveal";

const APP_URL = "https://app.onemind.life";

export default function FinalCta() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section}>
      <div className={styles.glow} aria-hidden />
      <div className="container" ref={ref}>
        <div className="reveal">
          <span className="eyebrow">Ready when you are</span>
          <h2 className={styles.title}>Ready to let the group decide?</h2>
          <p className={styles.sub}>
            Create your first decision in minutes. No account. No meetings.
            No endless back-and-forth.
          </p>
          <div className={`${styles.ctaRow} reveal reveal-2`}>
            <a href={APP_URL} className="btn btn-primary">
              Try OneMind Free
              <svg className="btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <p className={styles.meta}>Free · No account required</p>
        </div>
      </div>
    </section>
  );
}
