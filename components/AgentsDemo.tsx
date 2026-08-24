"use client";

import { useEffect, useState } from "react";
import styles from "./AgentsDemo.module.css";
import { useReveal } from "@/lib/useReveal";

type Step = {
  enabled: boolean;
  count: number;
  rate: boolean;
  customize: boolean;
  pulseCreate: boolean;
};

const steps: Step[] = [
  { enabled: false, count: 1, rate: false, customize: false, pulseCreate: false },
  { enabled: true, count: 1, rate: false, customize: false, pulseCreate: false },
  { enabled: true, count: 2, rate: false, customize: false, pulseCreate: false },
  { enabled: true, count: 3, rate: false, customize: false, pulseCreate: false },
  { enabled: true, count: 3, rate: true, customize: false, pulseCreate: false },
  { enabled: true, count: 3, rate: true, customize: false, pulseCreate: true },
];

const STEP_MS = 1000;
const HOLD_MS = 2000;

export default function AgentsDemo() {
  const ref = useReveal<HTMLDivElement>();
  const [i, setI] = useState(0);

  useEffect(() => {
    const delay = i === steps.length - 1 ? HOLD_MS : STEP_MS;
    const t = setTimeout(() => {
      setI((prev) => (prev + 1) % steps.length);
    }, delay);
    return () => clearTimeout(t);
  }, [i]);

  const s = steps[i];

  return (
    <section className={styles.section}>
      <div className="container" ref={ref}>
        <div className="section-head center reveal">
          <span className="eyebrow">New · AI participants</span>
          <h2 className="section-title">Not enough people in the room? Add AI agents.</h2>
          <p className="section-sub">
            Bring AI agents into a round to propose ideas or rate them
            alongside your group — how many, and what they&apos;re allowed
            to do, is entirely up to you.
          </p>
        </div>

        <div className={`${styles.stage} reveal reveal-2`}>
          <div className={styles.card}>
            <div className={styles.robotBadge} aria-hidden>
              <RobotIcon />
            </div>
            <h3 className={styles.cardTitle}>Add AI agents?</h3>

            <div className={styles.row}>
              <span className={styles.rowLabel}>Yes</span>
              <Toggle on={s.enabled} />
            </div>

            <div className={styles.divider} />

            <div className={`${styles.field} ${!s.enabled ? styles.faded : ""}`}>
              <div className={styles.fieldRow}>
                <div className={styles.fieldText}>
                  <p className={styles.fieldLabel}>How many agents?</p>
                  <p className={styles.fieldHint}>
                    {s.count} agent{s.count > 1 ? "s" : ""} will participate
                  </p>
                </div>
                <div className={styles.counter}>
                  <span className={styles.counterBtn}>−</span>
                  <span className={styles.counterNum} key={s.count}>
                    {s.count}
                  </span>
                  <span className={styles.counterBtn}>+</span>
                </div>
              </div>
            </div>

            <div className={`${styles.field} ${!s.enabled ? styles.faded : ""}`}>
              <div className={styles.fieldRow}>
                <div className={styles.fieldText}>
                  <p className={styles.fieldLabel}>Should agents also rate?</p>
                  <p className={styles.fieldHint}>
                    {s.rate ? "Yes, agents also rate ideas" : "No, agents only propose ideas"}
                  </p>
                </div>
                <Toggle on={s.rate} />
              </div>
            </div>

            <div className={`${styles.field} ${!s.enabled ? styles.faded : ""}`}>
              <div className={styles.fieldRow}>
                <div className={styles.fieldText}>
                  <p className={styles.fieldLabel}>Customize agents?</p>
                  <p className={styles.fieldHint}>
                    {s.customize ? "Yes, custom personas" : "No, use auto-generated agents"}
                  </p>
                </div>
                <Toggle on={s.customize} />
              </div>
            </div>

            <div className={`${styles.createBtn} ${s.pulseCreate ? styles.pulse : ""}`}>
              Create Chat
              <RocketIcon />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={`${styles.toggle} ${on ? styles.on : ""}`}>
      <span className={styles.knob} />
    </span>
  );
}

function RobotIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="8" width="14" height="12" rx="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8V4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="3.4" r="1.4" fill="currentColor" />
      <circle cx="9" cy="13.5" r="1.3" fill="currentColor" />
      <circle cx="15" cy="13.5" r="1.3" fill="currentColor" />
      <path d="M9.5 17h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M2.5 12.5v3M21.5 12.5v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function RocketIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path
        d="M13 3c3.6.6 6 3 6.6 6.6-1.8 1-3.4 2.6-4.4 4.4L11 15.8 8.2 13l2-4.2c1.8-1 3.4-2.6 2.8-5.8z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M8.2 13l-3 1 1-3M11 15.8l1 3-3 1" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="14.8" cy="9.2" r="1.3" fill="currentColor" />
    </svg>
  );
}
