"use client";

import styles from "./Benefits.module.css";
import { useReveal } from "@/lib/useReveal";

const items = [
  {
    title: "Anonymous",
    text: "People share what they actually think without worrying about hierarchy or judgment.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Equal voice",
    text: "Everyone participates through the same structured process — no hierarchy, no shortcuts.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="6" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="18" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.7" />
        <path d="M3 19c.6-2.7 2.4-4 3-4s2.4 1.3 3 4M15 19c.6-2.7 2.4-4 3-4s2.4 1.3 3 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Structured",
    text: "No chaotic discussion. OneMind moves the group through clear, timed decision rounds.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    ),
  },
  {
    title: "Automatic outcome",
    text: "The group doesn't need someone to manually interpret fifty responses — the answer just emerges.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M4 19V9M11 19V4M18 19v-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Benefits() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section} id="why-onemind">
      <div className="container" ref={ref}>
        <div className="section-head center reveal">
          <span className="eyebrow">Why OneMind</span>
          <h2 className="section-title">Built for better group decisions</h2>
        </div>

        <div className={styles.grid}>
          {items.map((item, i) => (
            <div key={item.title} className={`${styles.card} reveal reveal-${i + 1}`}>
              <div className={styles.icon}>{item.icon}</div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
