"use client";

import styles from "./Comparison.module.css";
import { useReveal } from "@/lib/useReveal";

const rows = [
  ["Long meetings", "Minutes"],
  ["Loudest voice dominates", "Every voice counts"],
  ["Public pressure", "Anonymous"],
  ["Endless discussion", "Structured rounds"],
  ["Manual interpretation", "Automatic result"],
  ["Surveys that get ignored", "A clear winner"],
];

export default function Comparison() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section className={styles.section}>
      <div className="container" ref={ref}>
        <div className="section-head center reveal">
          <span className="eyebrow">The difference</span>
          <h2 className="section-title">The old way vs. the OneMind way</h2>
        </div>

        <div className={`${styles.table} reveal reveal-2`}>
          <div className={styles.tableHead}>
            <div className={`${styles.headCell} ${styles.old}`}>Traditional</div>
            <div className={`${styles.headCell} ${styles.new}`}>OneMind</div>
          </div>
          {rows.map(([oldWay, newWay], i) => (
            <div
              className={`${styles.row} reveal`}
              key={oldWay}
              style={{ transitionDelay: `${0.05 + i * 0.06}s` }}
            >
              <div className={`${styles.cell} ${styles.old}`}>{oldWay}</div>
              <div className={`${styles.cell} ${styles.new}`}>{newWay}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
