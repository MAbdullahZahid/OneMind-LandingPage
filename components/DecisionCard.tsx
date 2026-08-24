"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

type Scenario = {
  question: string;
  round: string;
  options: string[];
  winner: number;
};

const scenarios: Scenario[] = [
  {
    question: "Where should we go Friday?",
    round: "Anonymous · Round 2",
    options: ["Beach", "Hiking trail", "New restaurant"],
    winner: 0,
  },
  {
    question: "What should we build next quarter?",
    round: "Anonymous · Round 2",
    options: ["Improve onboarding", "Mobile notifications", "Dark mode"],
    winner: 0,
  },
  {
    question: "Which venue for the offsite?",
    round: "Anonymous · Round 3",
    options: ["Lakeside lodge", "Downtown loft", "Co-working hall"],
    winner: 0,
  },
];

const REVEAL_MS = 1700;
const CYCLE_MS = 4800;

function TrophyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 4h10v4a5 5 0 01-10 0V4z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M7 5H4a3 3 0 003 5M17 5h3a3 3 0 01-3 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 13v3M9 20h6M10 20v-2.2a1 1 0 011-1h2a1 1 0 011 1V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DecisionCard() {
  const [index, setIndex] = useState(0);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    setResolved(false);
    const revealTimer = setTimeout(() => setResolved(true), REVEAL_MS);
    const nextTimer = setTimeout(() => {
      setIndex((i) => (i + 1) % scenarios.length);
    }, CYCLE_MS);
    return () => {
      clearTimeout(revealTimer);
      clearTimeout(nextTimer);
    };
  }, [index]);

  const scenario = scenarios[index];

  return (
    <div className={styles.stage}>
      <div className={styles.floatDot} style={{ "--fx": "-36px", "--fy": "18px", "--fd": "0s" } as React.CSSProperties} aria-hidden />
      <div className={styles.floatDot} style={{ "--fx": "620px", "--fy": "-24px", "--fd": "1.4s" } as React.CSSProperties} aria-hidden />
      <div className={styles.floatDot} style={{ "--fx": "580px", "--fy": "280px", "--fd": "0.7s" } as React.CSSProperties} aria-hidden />

      <div className={`${styles.card} ${resolved ? styles.cardResolved : ""}`} key={index}>
        <div className={styles.cardHead}>
          <p className={styles.cardQuestion}>{scenario.question}</p>
          <span className={styles.cardTag}>
            {resolved ? scenario.round : "Tallying votes"}
          </span>
        </div>

        <div className={styles.rows}>
          {scenario.options.map((label, i) => {
            const isWinner = i === scenario.winner;
            const isLoser = resolved && !isWinner;
            return (
              <div
                key={label}
                className={`${styles.row} ${resolved && isWinner ? styles.winner : ""} ${isLoser ? styles.dim : ""}`}
                style={{ "--delay": `${0.06 + i * 0.09}s` } as React.CSSProperties}
              >
                <span className={styles.rowLabel}>{label}</span>
                <span className={styles.rowMark}>
                  {resolved ? (
                    isWinner && (
                      <span className={styles.winnerTag}>
                        <TrophyIcon />
                        Winning idea
                      </span>
                    )
                  ) : (
                    <span className={styles.pulseBar} />
                  )}
                </span>
              </div>
            );
          })}
        </div>

        <div className={styles.cardFoot}>
          <span>ONEMIND · LIVE ROUND</span>
          <div className={styles.dots}>
            {scenarios.map((_, i) => (
              <span
                key={i}
                className={`${styles.dot} ${i === index ? styles.active : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
