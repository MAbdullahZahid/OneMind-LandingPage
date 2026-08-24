"use client";

import styles from "./Testimonials.module.css";
import { useReveal } from "@/lib/useReveal";

const testimonials = [
  {
    initials: "S",
    name: "Sara",
    role: "Team lead, beta tester",
    quote:
      "We used to spend 45 minutes going back and forth on where to focus next sprint. With OneMind it took five, and nobody felt talked over.",
    stars: 5,
  },
  {
    initials: "A",
    name: "Ahmed",
    role: "Founder, beta tester",
    quote:
      "The anonymous rating step is the whole thing. People pitched ideas they'd never have said out loud in our usual planning call.",
    stars: 5,
  },
  {
    initials: "M",
    name: "Maria",
    role: "Student, beta tester",
    quote:
      "Our group project picks used to end in someone quietly annoyed. This time the result just felt fair — everyone could see how we got there.",
    stars: 4,
  },
];

export default function Testimonials() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section}>
      <div className="container" ref={ref}>
        <div className="section-head center reveal">
          <span className="eyebrow">Early feedback</span>
          <h2 className="section-title">What early testers are saying</h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={t.name} className={`${styles.card} reveal reveal-${i + 1}`}>
              <div className={styles.stars} aria-label={`${t.stars} out of 5 stars`}>
                {"★".repeat(t.stars)}
                {"☆".repeat(5 - t.stars)}
              </div>
              <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
              <div className={styles.person}>
                <span className={styles.avatar} aria-hidden>
                  {t.initials}
                </span>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className={`${styles.note} reveal`}>
          From our private beta — thanks to everyone who tried an early round.
        </p>
      </div>
    </section>
  );
}
