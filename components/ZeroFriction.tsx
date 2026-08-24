"use client";

import styles from "./ZeroFriction.module.css";
import { useReveal } from "@/lib/useReveal";

const APP_URL = "https://app.onemind.life";

export default function ZeroFriction() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section}>
      <div className="container" ref={ref}>
        <div className={`${styles.inner} reveal`}>
          <h2 className={styles.title}>No accounts. No setup. Free.</h2>

          <div className={styles.flow}>
            <span className={styles.step}>Create</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.step}>Share</span>
            <span className={styles.arrow}>→</span>
            <span className={styles.step}>Decide</span>
          </div>

          <div className={styles.ctaRow}>
            <a href={APP_URL} className="btn btn-primary">
              Try It Free
            </a>
            <a href="/c/GLOBAL" className="btn btn-dark">
              Join the global chat →
            </a>
          </div>

          <p className={styles.meta}>Free · No account required · Invite your group</p>
        </div>
      </div>
    </section>
  );
}
