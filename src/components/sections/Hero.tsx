"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Profile } from "@/types/portfolio";
import styles from "./Hero.module.css";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const openingBeatRef = useRef<HTMLDivElement>(null);
  const secondaryGroupRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const closingBeatRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);

  const [videoSrc, setVideoSrc] = useState<string | undefined>(
    profile.heroVideoUrl,
  );
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isMobileFallback, setIsMobileFallback] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [mobilePaused, setMobilePaused] = useState(false);

  const heroVideoUrl = profile.heroVideoUrl;

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const desktopQuery = window.matchMedia("(min-width: 768px)");

    const syncMode = () => {
      setIsReducedMotion(reducedMotionQuery.matches);
      setIsMobileFallback(!reducedMotionQuery.matches && !desktopQuery.matches);
    };

    syncMode();
    reducedMotionQuery.addEventListener("change", syncMode);
    desktopQuery.addEventListener("change", syncMode);

    return () => {
      reducedMotionQuery.removeEventListener("change", syncMode);
      desktopQuery.removeEventListener("change", syncMode);
    };
  }, []);

  // Preload the scrub-optimized video into an in-memory Blob URL on desktop
  // so every seek reads directly from RAM with zero network/range-request latency.
  useEffect(() => {
    if (!heroVideoUrl || isReducedMotion || isMobileFallback) {
      setVideoSrc(heroVideoUrl);
      return;
    }

    let cancelled = false;
    let objectUrl: string | null = null;

    fetch(heroVideoUrl)
      .then((res) => (res.ok ? res.blob() : null))
      .then((blob) => {
        if (!blob || cancelled) {
          return;
        }
        objectUrl = URL.createObjectURL(blob);
        setVideoSrc(objectUrl);
      })
      .catch(() => {
        // Fall back to direct URL if fetch fails
      });

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [heroVideoUrl, isMobileFallback, isReducedMotion]);

  useEffect(() => {
    if (!videoSrc || videoError || isReducedMotion) {
      return;
    }

    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) {
      return;
    }

    if (isMobileFallback) {
      video.loop = true;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setVideoReady(true);
            setMobilePaused(false);
          })
          .catch(() => setMobilePaused(true));
      }
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    let rafId = 0;
    let rafRunning = false;
    let targetTime = 0.001;
    let currentSmoothTime = 0.001;
    let initialized = false;
    let ctx: gsap.Context | null = null;

    const tickVideoFrame = () => {
      const diff = targetTime - currentSmoothTime;

      if (Math.abs(diff) <= 0.003) {
        currentSmoothTime = targetTime;
        if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.005) {
          video.currentTime = targetTime;
        }
        rafRunning = false;
        return;
      }

      currentSmoothTime += diff * 0.28;
      if (!video.seeking && Math.abs(video.currentTime - currentSmoothTime) > 0.008) {
        video.currentTime = currentSmoothTime;
      }

      rafId = requestAnimationFrame(tickVideoFrame);
    };

    const scheduleSeek = () => {
      if (!rafRunning) {
        rafRunning = true;
        rafId = requestAnimationFrame(tickVideoFrame);
      }
    };

    const initScrollSequence = () => {
      if (initialized) {
        return;
      }

      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) {
        return;
      }

      initialized = true;
      video.pause();
      video.currentTime = 0.001;
      currentSmoothTime = 0.001;
      targetTime = 0.001;
      setVideoReady(true);

      ctx?.revert();
      ctx = gsap.context(() => {
        gsap.fromTo(
          [headlineRef.current, secondaryGroupRef.current],
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.08,
            clearProps: "transform",
          },
        );

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: () => {
              const headerHeight =
                document.querySelector("header")?.getBoundingClientRect().height ??
                72;
              return `top ${Math.round(headerHeight)}px`;
            },
            end: "+=300%",
            pin: true,
            scrub: 0.25,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              targetTime = Math.min(
                Math.max(self.progress * duration, 0.001),
                Math.max(duration - 0.04, 0.001),
              );
              if (progressFillRef.current) {
                progressFillRef.current.style.transform = `scaleX(${self.progress})`;
              }
              scheduleSeek();
            },
          },
        });

        // 0% -> 25%: Opening environment settles; scroll cue fades out
        tl.to(
          scrollCueRef.current,
          { autoAlpha: 0, duration: 0.14, ease: "none" },
          0.02,
        );

        // 25% -> 50%: Fade secondary copy and opening title as stunt action intensifies
        tl.to(
          secondaryGroupRef.current,
          { autoAlpha: 0, y: -18, duration: 0.22, ease: "power2.inOut" },
          0.25,
        );
        tl.to(
          openingBeatRef.current,
          {
            autoAlpha: 0,
            y: -24,
            pointerEvents: "none",
            duration: 0.18,
            ease: "power2.inOut",
          },
          0.38,
        );

        // 50% -> 75%: Maximum prominence for the stunt choreography
        tl.to(
          scrimRef.current,
          { opacity: 0.35, duration: 0.2, ease: "none" },
          0.5,
        );

        // 75% -> 100%: Deepen left scrim and reveal closing tagline + Explore Works CTA
        tl.to(
          scrimRef.current,
          { opacity: 0.92, duration: 0.16, ease: "none" },
          0.74,
        );
        tl.fromTo(
          closingBeatRef.current,
          { autoAlpha: 0, y: 24, pointerEvents: "none" },
          {
            autoAlpha: 1,
            y: 0,
            pointerEvents: "auto",
            duration: 0.2,
            ease: "power2.out",
          },
          0.78,
        );
      }, section);

      ScrollTrigger.refresh();
    };

    const handleReady = () => {
      initScrollSequence();
    };

    if (video.readyState >= 1) {
      initScrollSequence();
    } else {
      video.addEventListener("loadedmetadata", handleReady);
      video.addEventListener("loadeddata", handleReady);
      video.load();
    }

    return () => {
      rafRunning = false;
      cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", handleReady);
      video.removeEventListener("loadeddata", handleReady);
      ctx?.revert();
    };
  }, [videoSrc, isMobileFallback, isReducedMotion, videoError]);

  const handleToggleMobilePlayback = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused) {
      void video.play();
      setMobilePaused(false);
    } else {
      video.pause();
      setMobilePaused(true);
    }
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      <div className={styles.mediaLayer} aria-hidden="true">
        <Image
          src={profile.heroPoster.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.posterFallback}
        />

        {videoSrc && !videoError && !isReducedMotion && (
          <video
            ref={videoRef}
            className={
              videoReady
                ? `${styles.video} ${styles.videoReady}`
                : styles.video
            }
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
            onError={() => setVideoError(true)}
          />
        )}
      </div>

      <div ref={scrimRef} className={styles.scrim} aria-hidden="true" />
      <div className={styles.bottomFade} aria-hidden="true" />

      <Container className={styles.stage}>
        <div ref={openingBeatRef} className={styles.openingBeat}>
          <p className={styles.subtitle}>{profile.role}</p>
          <h1 id="hero-heading" ref={headlineRef} className={styles.headline}>
            {profile.wordmark}
          </h1>
          <div ref={secondaryGroupRef} className={styles.secondaryGroup}>
            <p className={styles.tagline}>{profile.heroTagline}</p>
            <p className={styles.statement}>{profile.heroStatement}</p>
            <div className={styles.actions}>
              <Button href="/#works" variant="primary">
                View Works
              </Button>
              <Button href="/#contact" variant="secondary">
                Contact
              </Button>
            </div>
          </div>
        </div>

        <div
          ref={closingBeatRef}
          className={styles.closingBeat}
          aria-label="Closing call to action"
        >
          <p className={styles.closingTagline}>
            Action. <span className={styles.closingAccent}>Precision.</span>{" "}
            Cinema.
          </p>
          <div className={styles.actions}>
            <Button href="/#works" variant="primary">
              Explore Works
            </Button>
            <Button href="/projects" variant="secondary">
              All Projects
            </Button>
          </div>
        </div>
      </Container>

      <div ref={scrollCueRef} className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollTrack}>
          <span className={styles.scrollRunner} />
        </span>
        <span>Scroll</span>
      </div>

      {isMobileFallback && videoSrc && !videoError && (
        <button
          type="button"
          className={styles.mobileControl}
          onClick={handleToggleMobilePlayback}
          aria-label={
            mobilePaused ? "Play background video" : "Pause background video"
          }
        >
          {mobilePaused ? "Play" : "Pause"}
        </button>
      )}

      <div className={styles.progressTrack} aria-hidden="true">
        <div ref={progressFillRef} className={styles.progressFill} />
      </div>
    </section>
  );
}
