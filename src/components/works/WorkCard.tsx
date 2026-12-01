import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/types/portfolio";
import styles from "./WorkCard.module.css";

interface WorkCardProps {
  work: Work;
}

export function WorkCard({ work }: WorkCardProps) {
  const isPortrait = work.poster.height > work.poster.width;

  return (
    <article className={styles.card}>
      <Link href={`/works/${work.slug}`} className={styles.link}>
        <div
          className={isPortrait ? styles.mediaFramePortrait : styles.mediaFrame}
        >
          <Image
            src={work.poster.src}
            alt={work.poster.alt}
            width={work.poster.width}
            height={work.poster.height}
            className={styles.poster}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          />
        </div>

        <div className={styles.body}>
          <div className={styles.metaRow}>
            <span>{work.role}</span>
            <span className={styles.year}>{work.year}</span>
          </div>
          <h3 className={styles.title}>{work.title}</h3>
          <p className={styles.summary}>{work.summary}</p>
          {work.mediaUrl && <span className={styles.videoTag}>Includes video</span>}
        </div>
      </Link>
    </article>
  );
}
