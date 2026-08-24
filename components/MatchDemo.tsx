"use client";

import { useEffect, useState } from "react";
import styles from "./MatchDemo.module.css";
import { useReveal } from "@/lib/useReveal";

type Outcome = "a" | "b" | "equal";

type Matchup = {
  question: string;
  optionA: string;
  optionB: string;
  outcome: Outcome;
};

const matches: Matchup[] = [
  {
    question: "What's the single most important thing we should do to get OneMind its first real, returning users?",
    optionA:
      "First, make OneMind work for one named council member by attaching it to their existing weekly routine — so they return unprompted; then offer that proven habit to others.",
    optionB:
      "The first session should create a 'wow moment' by showing OneMind's value instantly. Let multiple ideas compete and refine into the best answer.",
    outcome: "b",
  },
  {
    question: "What's the single most important thing we should do to get OneMind its first real, returning users?",
    optionA: "Add a public leaderboard of the week's best decisions.",
    optionB: "Let people replay how a decision was reached, round by round.",
    outcome: "equal",
  },
  {
    question: "What's the single most important thing we should do to get OneMind its first real, returning users?",
    optionA: "Auto-generate a one-line summary people can share after voting.",
    optionB: "Send a gentle nudge only to people who haven't voted yet.",
    outcome: "a",
  },
];

const SHOW_MS = 1500;
const CYCLE_MS = 4600;

function Speaker() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M5 9v6h4l5 4V5L9 9H5z"
        fill="currentColor"
      />
      <path
        d="M16.5 9a4 4 0 010 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function MatchDemo() {
  const ref = useReveal<HTMLDivElement>();
  const [index, setIndex] = useState(0);
  const [resolved, setResolved] = useState(false);

  useEffect(() => {
    setResolved(false);
    const resolveTimer = setTimeout(() => setResolved(true), SHOW_MS);
    const nextTimer = setTimeout(() => {
      setIndex((i) => (i + 1) % matches.length);
    }, CYCLE_MS);
    return () => {
      clearTimeout(resolveTimer);
      clearTimeout(nextTimer);
    };
  }, [index]);

  const match = matches[index];
  const aWins = resolved && match.outcome === "a";
  const bWins = resolved && match.outcome === "b";
  const isEqual = resolved && match.outcome === "equal";
  const hasWinner = aWins || bWins;

  return (
    <section className={styles.section}>
      <div className={styles.glowA} aria-hidden />
      <div className={styles.glowB} aria-hidden />
      <div className="container" ref={ref}>
        <div className={`${styles.head} reveal`}>
          <span className={`eyebrow ${styles.eyebrow}`}>Round two · Rate</span>
          <h2 className={styles.title}>Which idea is better? Tap one.</h2>
          <p className={styles.sub}>
            OneMind puts ideas head-to-head. Prefer one, or call it equal —
            across every round, that&apos;s how the group&apos;s answer
            takes shape.
          </p>
        </div>

        <div className={`${styles.stage} reveal reveal-2`}>
          <div className={styles.card} key={index}>
            <div className={styles.cardTop}>
              <span className={styles.matchTag}>Live round · OneMind Council</span>
            </div>

            <div className={styles.questionBox}>
              <p className={styles.questionText}>{match.question}</p>
              <div className={styles.questionSpeaker}>
                <span className={styles.speaker} aria-hidden>
                  <Speaker />
                </span>
              </div>
            </div>

            <p className={styles.caption}>Which is better? Tap one.</p>
            <p className={styles.matchLabel}>Match {index + 1}</p>

            <div
              className={`${styles.option} ${aWins ? styles.winner : ""} ${
                hasWinner && !aWins ? styles.dim : ""
              }`}
            >
              <p className={styles.optionText}>{match.optionA}</p>
              <div className={styles.optionFoot}>
                <span className={styles.speaker} aria-hidden>
                  <Speaker />
                </span>
                <span className={styles.badge}>Preferred</span>
              </div>
            </div>

            <div className={styles.divider}>
              <span className={styles.line} />
              <span className={`${styles.equalBtn} ${isEqual ? styles.active : ""}`}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 3v18M6 7l-3 6a3 3 0 006 0l-3-6zM18 7l-3 6a3 3 0 006 0l-3-6zM4 21h16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Equal
              </span>
              <span className={styles.line} />
            </div>

            <div
              className={`${styles.option} ${bWins ? styles.winner : ""} ${
                hasWinner && !bWins ? styles.dim : ""
              }`}
            >
              <p className={styles.optionText}>{match.optionB}</p>
              <div className={styles.optionFoot}>
                <span className={styles.speaker} aria-hidden>
                  <Speaker />
                </span>
                <span className={styles.badge}>Preferred</span>
              </div>
            </div>

            <div className={styles.cardFoot}>
              <span>ONEMIND · LIVE MATCH</span>
              <div className={styles.dots}>
                {matches.map((_, i) => (
                  <span
                    key={i}
                    className={`${styles.dot} ${i === index ? styles.active : ""}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
