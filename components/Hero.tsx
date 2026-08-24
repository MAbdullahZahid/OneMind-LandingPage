import styles from "./Hero.module.css";
import DecisionCard from "./DecisionCard";
import NeuralBg from "./NeuralBg";

const APP_URL = "https://app.onemind.life";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <NeuralBg />
      <div className={styles.glow} aria-hidden />
      <div className="container">
        <div className={styles.inner}>
          <span className={styles.badge}>Anonymous · Structured · Automatic</span>

          <h1 className={styles.title}>
            Get a real group decision in minutes — <em>not meetings.</em>
          </h1>

          <p className={styles.sub}>
            Stop letting the loudest voice win. OneMind runs anonymous,
            structured rounds where every voice counts equally and a clear
            answer emerges automatically — without endless meetings, surveys
            that go nowhere, or steamrolled team members.
          </p>

          <div className={styles.ctaRow}>
            <a href={APP_URL} className="btn btn-primary">
              Try It Free
              <svg className="btn-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="/c/GLOBAL" className="btn btn-ghost">
              Join the global chat →
            </a>
          </div>

          <p className={styles.meta}>Free · No account · 30 seconds</p>
        </div>

        <DecisionCard />
      </div>
    </section>
  );
}
