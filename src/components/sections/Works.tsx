import { Showreel } from "@/components/media/Showreel";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WorkCard } from "@/components/works/WorkCard";
import type { ShowreelMedia, Work } from "@/types/portfolio";
import styles from "./Works.module.css";

interface WorksProps {
  works: Work[];
  totalCount?: number;
  imdbUrl?: string;
  showreel?: ShowreelMedia;
}

export function Works({ works, totalCount, imdbUrl, showreel }: WorksProps) {
  const count = totalCount ?? works.length;

  return (
    <section id="works" className={styles.section} aria-labelledby="works-heading">
      <Container>
        <div className={styles.headerRow}>
          <div className={styles.header}>
            <h2 id="works-heading" className={styles.heading}>
              Selected Works
            </h2>
            <p className={styles.subtitle}>
              Featured stunt direction credits. Explore all {count} verified feature films in the
              scrolling Projects showcase.
            </p>
          </div>

          <div className={styles.headerActions}>
            <Button href="/projects" variant="primary">
              All {count} Projects
            </Button>
            {imdbUrl && (
              <Button href={imdbUrl} external variant="secondary">
                IMDb Credits
              </Button>
            )}
          </div>
        </div>

        {works.length === 0 ? (
          <div className={styles.emptyState} role="status">
            <h3 className={styles.emptyTitle}>Portfolio credits are being updated</h3>
            <p className={styles.emptyBody}>
              Verified production reels and stunt credits are currently being prepared for release.
              Reach out directly to request a private reel or full credit sheet.
            </p>
            <Button href="/#contact" variant="primary">
              Request private reel
            </Button>
          </div>
        ) : (
          <div className={styles.grid}>
            {works.map((work) => (
              <WorkCard key={work.slug} work={work} />
            ))}
          </div>
        )}

        {showreel && (
          <div className={styles.showreelBlock}>
            <h3 className={styles.showreelHeading}>{showreel.title}</h3>
            <Showreel
              title={showreel.title}
              poster={showreel.poster}
              videoUrl={showreel.videoUrl}
              videoUrls={showreel.videoUrls}
              captionsUrl={showreel.captionsUrl}
              description={showreel.description}
              autoPlaySequence
            />
          </div>
        )}
      </Container>
    </section>
  );
}
