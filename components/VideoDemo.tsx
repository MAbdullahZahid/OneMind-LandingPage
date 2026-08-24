"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./VideoDemo.module.css";
import { useReveal } from "@/lib/useReveal";

const videoSrc: string | null = "/videos/onemind-demo.mp4";
const posterSrc: string | null = null;

export default function VideoDemo() {
  const ref = useReveal<HTMLDivElement>();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsSoundTap, setNeedsSoundTap] = useState(false);

  useEffect(() => {
    if (!videoSrc) return;
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;

    const tryPlayWithSound = () => {
      video.muted = false;
      video
        .play()
        .then(() => setNeedsSoundTap(false))
        .catch(() => {
          video.muted = true;
          setNeedsSoundTap(true);
          video.play().catch(() => {});
        });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tryPlayWithSound();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const handleUnmute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.play().catch(() => {});
    setNeedsSoundTap(false);
  };

  return (
    <section className={styles.section}>
      <div className={styles.glow} aria-hidden />
      <div className="container" ref={ref}>
        <div className={`${styles.head} reveal`}>
          <span className={`eyebrow ${styles.eyebrow}`}>See it in action</span>
          <h2 className={styles.title}>Watch a decision happen</h2>
          <p className={styles.sub}>
            Propose, rate, decide — a full round takes about as long as this
            clip.
          </p>
        </div>

        <div className={`${styles.frame} reveal reveal-2`} ref={frameRef}>
          {videoSrc ? (
            <>
              <video
                ref={videoRef}
                className={styles.video}
                src={videoSrc}
                poster={posterSrc ?? undefined}
                loop
                playsInline
                preload="metadata"
              />
              {needsSoundTap && (
                <button
                  type="button"
                  className={styles.soundPill}
                  onClick={handleUnmute}
                >
                  <SpeakerIcon /> Tap for sound
                </button>
              )}
            </>
          ) : (
            <div className={styles.placeholder}>
              <span className={styles.pulse} aria-hidden>
                <span className={styles.pulseInner} />
              </span>
              <span className={styles.placeholderText}>Demo video — coming soon</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SpeakerIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 9v6h4l5 4V5L9 9H5z" fill="currentColor" />
      <path
        d="M16.5 8a5.5 5.5 0 010 8M19 5.5a9 9 0 010 13"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
