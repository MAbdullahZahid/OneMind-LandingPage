"use client";

import styles from "./Problem.module.css";
import { useReveal } from "@/lib/useReveal";

const points = [
  {
    title: "The loudest voice wins",
    text: "Meetings often favor whoever talks the most or has the strongest personality — not the best idea.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 9v6h4l5 4V5L9 9H5z"
          fill="currentColor"
        />
        <path
          d="M17 8.5c1.4 1 1.4 6 0 7M19.5 6c2.3 2 2.3 10 0 12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Endless discussion",
    text: "Everyone has an opinion, but nobody knows when it's actually time to decide and move on.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M20 12a8 8 0 10-2.6 5.9"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M20 6.5V12h-5.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Surveys go nowhere",
    text: "You collect responses, but someone still has to interpret them and make the final call anyway.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="4" width="14" height="17" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9 3.5h6a1 1 0 011 1V6H8V4.5a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M9 13l2 2 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Problem() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section}>
      <div className="container" ref={ref}>
        <div className={`${styles.head} reveal`}>
          <span className="eyebrow">The problem</span>
          <h2 className={styles.title}>Group decisions shouldn&apos;t be this hard.</h2>
        </div>

        <div className={styles.grid}>
          {points.map((p, i) => (
            <div
              key={p.title}
              className={`${styles.card} reveal reveal-${i + 1}`}
            >
              <div className={styles.icon} aria-hidden>
                {p.icon}
              </div>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardText}>{p.text}</p>
            </div>
          ))}
        </div>

        <p className={`${styles.arrow} reveal reveal-4`}>OneMind changes the process ↓</p>
      </div>
    </section>
  );
}

