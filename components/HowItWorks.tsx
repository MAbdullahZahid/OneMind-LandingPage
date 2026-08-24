"use client";

import styles from "./HowItWorks.module.css";
import { useReveal } from "@/lib/useReveal";

const steps = [
  {
    n: "01",
    tag: "Round one",
    title: "Propose",
    text: "Everyone submits their ideas anonymously. No names, no hierarchy, no pressure to agree with whoever spoke first.",
  },
  {
    n: "02",
    tag: "Round two",
    title: "Rate",
    text: "The group rates every idea on a simple scale. Fair, transparent, and impossible to manipulate.",
  },
  {
    n: "03",
    tag: "Result",
    title: "Decide",
    text: "The strongest idea rises to the top automatically — your group's answer, ranked fairly and ready to act on.",
  },
];

export default function HowItWorks() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section} id="how-it-works">
      <div className="container" ref={ref}>
        <div className="section-head center reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="section-title">Three simple steps to a clear decision</h2>
        </div>

        <div className={styles.grid}>
          {steps.map((s, i) => (
            <div key={s.n} className={`${styles.step} reveal reveal-${i + 1}`}>
              <span className={styles.num}>{s.n}</span>
              <p className={styles.stepTag}>{s.tag}</p>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepText}>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
