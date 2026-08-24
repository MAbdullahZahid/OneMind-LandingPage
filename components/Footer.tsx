import Logo from "./Logo";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Logo tone="light" iconSize={36} />
            <p className={styles.tagline}>
              Better decisions, together. Anonymous, structured group
              decisions — free, with no account required.
            </p>
            <div className={styles.social} style={{ marginTop: 22 }}>
              <a
                href="https://www.instagram.com/onemind.life"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="OneMind on Instagram"
                className={styles.socialLink}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5.5" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.7" />
                  <circle cx="17.35" cy="6.65" r="1.15" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@onemind.life"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="OneMind on TikTok"
                className={styles.socialLink}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M16.6 3c.4 2.2 1.9 3.9 4.4 4.1v2.9c-1.5.1-2.9-.4-4.1-1.2v6.5a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v3a2.8 2.8 0 1 0 1.9 2.6V3h2.6z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@OneMind.LifeOfficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="OneMind on YouTube"
                className={styles.socialLink}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M10.5 9.3v5.4l4.6-2.7-4.6-2.7z" fill="currentColor" />
                </svg>
              </a>
              <a
                href="https://x.com/onemindlife"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="OneMind on X"
                className={styles.socialLink}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3.5 3l7.3 9.3L3.9 21h2.4l6-6.9 4.7 6.9h4.5l-7.6-9.8L20.6 3h-2.4l-5.6 6.5L8.1 3H3.5z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/onemindlife"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="OneMind on LinkedIn"
                className={styles.socialLink}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6.94 8.5H3.56V20.44h3.38V8.5ZM5.25 3.06a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 20.44h-3.38v-6.26c0-1.49-.03-3.41-2.08-3.41-2.08 0-2.4 1.63-2.4 3.3v6.37H9.2V8.5h3.24v1.64h.05c.45-.86 1.56-1.77 3.22-1.77 3.44 0 4.73 2.26 4.73 6.19v5.88Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.cols}>
            <div>
              <p className={styles.colTitle}>Product</p>
              <div className={styles.colLinks}>
                <a href="#how-it-works">How It Works</a>
                <a href="#why-onemind">Why OneMind</a>
                <a href="/c/GLOBAL">Global Chat</a>
              </div>
            </div>
            <div>
              <p className={styles.colTitle}>Get started</p>
              <div className={styles.colLinks}>
                <a href="https://app.onemind.life">Try It Free</a>
                <a href="/c/GLOBAL">Join the global chat</a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {year} OneMind. All rights reserved.</p>
          <p className={styles.made}>FREE · NO ACCOUNT REQUIRED</p>
        </div>
      </div>
    </footer>
  );
}
