"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { ImageAsset } from "@/types/portfolio";
import styles from "./Showreel.module.css";

interface ShowreelProps {
  title: string;
  poster: ImageAsset;
  videoUrl?: string;
  videoUrls?: string[];
  captionsUrl?: string;
  description?: string;
  autoPlaySequence?: boolean;
}

const CROSSFADE_LEAD_SECONDS = 0.65;
const CROSSFADE_MS = 700;

export function Showreel({
  title,
  poster,
  videoUrl,
  videoUrls,
  captionsUrl,
  description,
  autoPlaySequence = false,
}: ShowreelProps) {
  const playlist = useMemo(() => {
    if (videoUrls && videoUrls.length > 0) {
      return videoUrls;
    }
    return videoUrl ? [videoUrl] : [];
  }, [videoUrl, videoUrls]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    autoPlaySequence && playlist.length > 0,
  );
  const [videoError, setVideoError] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const transitionLockRef = useRef(false);
  const cleanupTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startedInitialRef = useRef(false);
  const playButtonRef = useRef<HTMLButtonElement>(null);

  const startClipAt = useCallback((index: number) => {
    const video = videoRefs.current[index];
    if (!video) {
      return;
    }
    video.muted = true;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Ignore browser autoplay rejection
      });
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || playlist.length === 0 || videoError) {
      return;
    }

    if (autoPlaySequence && playlist.length > 1) {
      if (!startedInitialRef.current) {
        startedInitialRef.current = true;
        startClipAt(0);
      }
      return;
    }

    const singleVideo = videoRefs.current[0];
    if (singleVideo) {
      singleVideo.muted = true;
      void singleVideo.play().catch(() => {});
    }
  }, [autoPlaySequence, isPlaying, playlist.length, startClipAt, videoError]);

  useEffect(() => {
    return () => {
      if (cleanupTimerRef.current) {
        clearTimeout(cleanupTimerRef.current);
      }
    };
  }, []);

  const advanceToNext = useCallback(
    (fromIndex: number) => {
      if (playlist.length <= 1 || transitionLockRef.current) {
        return;
      }

      transitionLockRef.current = true;
      const nextIndex = (fromIndex + 1) % playlist.length;
      startClipAt(nextIndex);
      setActiveIndex(nextIndex);

      if (cleanupTimerRef.current) {
        clearTimeout(cleanupTimerRef.current);
      }

      cleanupTimerRef.current = setTimeout(() => {
        const outgoing = videoRefs.current[fromIndex];
        if (outgoing) {
          outgoing.pause();
          outgoing.currentTime = 0;
        }
        transitionLockRef.current = false;
      }, CROSSFADE_MS);
    },
    [playlist.length, startClipAt],
  );

  const handleTimeUpdate = (index: number) => {
    if (!autoPlaySequence || playlist.length <= 1 || index !== activeIndex) {
      return;
    }
    const video = videoRefs.current[index];
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }
    if (video.duration - video.currentTime <= CROSSFADE_LEAD_SECONDS) {
      advanceToNext(index);
    }
  };

  const handleEnded = (index: number) => {
    if (playlist.length <= 1) {
      const video = videoRefs.current[index];
      if (video) {
        video.currentTime = 0;
        void video.play().catch(() => {});
      }
      return;
    }

    if (index === activeIndex) {
      advanceToNext(index);
    }
  };

  if (isPlaying && playlist.length > 0 && !videoError) {
    if (autoPlaySequence && playlist.length > 1) {
      return (
        <div className={styles.container}>
          <div className={styles.wrapper}>
            {playlist.map((src, index) => (
              <video
                key={src}
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                className={
                  index === activeIndex
                    ? `${styles.videoLayer} ${styles.videoLayerActive}`
                    : styles.videoLayer
                }
                src={src}
                muted
                playsInline
                disablePictureInPicture
                preload="auto"
                poster={index === 0 && !posterError ? poster.src : undefined}
                onTimeUpdate={() => handleTimeUpdate(index)}
                onEnded={() => handleEnded(index)}
                onError={() => setVideoError(true)}
              />
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <video
            ref={(el) => {
              videoRefs.current[0] = el;
            }}
            className={styles.video}
            src={playlist[0]}
            controls={!autoPlaySequence}
            autoPlay
            muted
            loop={autoPlaySequence}
            playsInline
            disablePictureInPicture={autoPlaySequence}
            preload="auto"
            poster={posterError ? undefined : poster.src}
            onError={() => setVideoError(true)}
          >
            {captionsUrl && (
              <track
                kind="captions"
                src={captionsUrl}
                srcLang="en"
                label="English captions"
                default
              />
            )}
            Your browser does not support HTML5 video playback.
          </video>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {!posterError && (
          <Image
            src={poster.src}
            alt={poster.alt}
            width={poster.width}
            height={poster.height}
            className={styles.poster}
            sizes="(max-width: 1024px) 100vw, 1184px"
            onError={() => setPosterError(true)}
          />
        )}

        <div className={styles.overlay}>
          <div className={styles.meta}>
            <h3 className={styles.title}>{title}</h3>
            {description && <p className={styles.description}>{description}</p>}
          </div>

          {playlist.length > 0 && !videoError && (
            <div className={styles.controls}>
              <Button
                ref={playButtonRef}
                variant="primary"
                onClick={() => {
                  setVideoError(false);
                  setIsPlaying(true);
                }}
                aria-label={`Play ${title}`}
              >
                Play showreel
              </Button>
            </div>
          )}
        </div>
      </div>

      {videoError && (
        <div className={styles.errorBox} role="status">
          <p className={styles.errorTitle}>Video could not be loaded.</p>
          <p className={styles.description}>
            The static poster remains available. Verify the media file path or try again later.
          </p>
        </div>
      )}
    </div>
  );
}
