"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { ImageAsset } from "@/types/portfolio";
import styles from "./Showreel.module.css";

interface ShowreelProps {
  title: string;
  poster: ImageAsset;
  videoUrl?: string;
  captionsUrl?: string;
  description?: string;
}

export function Showreel({
  title,
  poster,
  videoUrl,
  captionsUrl,
  description,
}: ShowreelProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [posterError, setPosterError] = useState(false);
  const playButtonRef = useRef<HTMLButtonElement>(null);

  const handleStop = () => {
    setIsPlaying(false);
    requestAnimationFrame(() => {
      playButtonRef.current?.focus();
    });
  };

  if (isPlaying && videoUrl && !videoError) {
    return (
      <div>
        <div className={styles.wrapper}>
          <video
            className={styles.video}
            controls
            autoPlay
            playsInline
            poster={posterError ? undefined : poster.src}
            onError={() => setVideoError(true)}
          >
            <source src={videoUrl} />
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
        <div className={styles.closeBar}>
          <span className={styles.captionNote}>{title}</span>
          <Button variant="ghost" onClick={handleStop}>
            Return to poster
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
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

          {videoUrl && !videoError && (
            <div className={styles.controls}>
              <Button
                ref={playButtonRef}
                variant="primary"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play ${title}`}
              >
                Play video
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
