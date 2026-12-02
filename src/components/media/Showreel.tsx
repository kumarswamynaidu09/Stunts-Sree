"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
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

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    autoPlaySequence && playlist.length > 0,
  );
  const [videoError, setVideoError] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);

  const activeSrc = playlist[currentIndex];

  useEffect(() => {
    const video = videoRef.current;
    if (!isPlaying || !video || !activeSrc || videoError) {
      return;
    }

    video.muted = true;
    video.load();
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Ignore browser autoplay rejection; poster remains visible underneath
      });
    }
  }, [activeSrc, isPlaying, videoError]);

  const handleEnded = () => {
    if (playlist.length > 1) {
      setCurrentIndex((prev) => (prev + 1) % playlist.length);
    } else if (videoRef.current) {
      videoRef.current.currentTime = 0;
      void videoRef.current.play();
    }
  };

  if (isPlaying && activeSrc && !videoError) {
    return (
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <video
            ref={videoRef}
            className={styles.video}
            src={activeSrc}
            controls={!autoPlaySequence}
            autoPlay
            muted
            playsInline
            disablePictureInPicture={autoPlaySequence}
            preload="auto"
            poster={posterError ? undefined : poster.src}
            onEnded={handleEnded}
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
