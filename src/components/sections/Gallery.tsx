"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import type { GalleryItem } from "@/content/gallery";
import styles from "./Gallery.module.css";

interface GalleryProps {
  items: GalleryItem[];
}

export function Gallery({ items }: GalleryProps) {
  const [isPaused, setIsPaused] = useState(false);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      className={styles.section}
      aria-labelledby="gallery-heading"
    >
      <Container>
        <div className={styles.headerRow}>
          <div className={styles.headerCopy}>
            <h2 id="gallery-heading" className={styles.heading}>
              Gallery
            </h2>
            <p className={styles.subtitle}>
              Behind-the-scenes action direction, rehearsals, and moments on set.
            </p>
          </div>

          <div className={styles.controls}>
            <button
              type="button"
              className={styles.toggleButton}
              aria-pressed={isPaused}
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? "Resume slideshow" : "Pause slideshow"}
            </button>
          </div>
        </div>
      </Container>

      <div
        className={styles.viewport}
        role="region"
        aria-label="Continuous horizontal photo slideshow"
      >
        <div
          className={
            isPaused ? `${styles.track} ${styles.trackPaused}` : styles.track
          }
        >
          <div className={styles.group}>
            {items.map((item) => (
              <figure
                key={item.id}
                className={styles.slide}
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 767px) 80vw, 480px"
                  className={styles.photo}
                />
              </figure>
            ))}
          </div>

          <div
            className={`${styles.group} ${styles.duplicateGroup}`}
            aria-hidden="true"
          >
            {items.map((item) => (
              <figure
                key={`${item.id}-dup`}
                className={styles.slide}
                style={{ aspectRatio: `${item.width} / ${item.height}` }}
              >
                <Image
                  src={item.src}
                  alt=""
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 767px) 80vw, 480px"
                  className={styles.photo}
                />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
