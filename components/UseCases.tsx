"use client";

import styles from "./UseCases.module.css";
import { useReveal } from "@/lib/useReveal";

const cases = [
  { emoji: "👥", title: "Teams", text: "What should we build next?" },
  { emoji: "🎓", title: "Students", text: "Which project idea should we choose?" },
  { emoji: "🏠", title: "Friends", text: "Where should we go this weekend?" },
  { emoji: "🌍", title: "Communities", text: "What should we do together?" },
  { emoji: "💡", title: "Brainstorming", text: "Which idea deserves to move forward?" },
  { emoji: "⚡", title: "Everyday decisions", text: "Stop arguing. Let the group decide." },
];

export default function UseCases() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section}>
      <div className="container" ref={ref}>
        <div className="section-head center reveal">
          <span className="eyebrow">Use cases</span>
          <h2 className="section-title">What could your group decide?</h2>
        </div>

        <div className={styles.grid}>
          {cases.map((c, i) => (
            <div key={c.title} className={`${styles.card} reveal reveal-${(i % 4) + 1}`}>
              <div className={styles.emoji} aria-hidden>
                {c.emoji}
              </div>
              <h3 className={styles.title}>{c.title}</h3>
              <p className={styles.text}>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
