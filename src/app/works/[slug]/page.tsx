import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Showreel } from "@/components/media/Showreel";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  getAdjacentWorks,
  getAllWorkSlugs,
  getProfile,
  getWorkBySlug,
} from "@/lib/content";
import { buildWorkMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) {
    return {
      title: "Work not found",
    };
  }
  return buildWorkMetadata(work);
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const profile = getProfile();
  const { previous, next } = getAdjacentWorks(work.slug);
  const isPortrait = work.poster.height > work.poster.width;
  const isSquare = work.poster.height === work.poster.width;
  const isPosterSidebarLayout = (isPortrait || isSquare) && !work.mediaUrl;

  return (
    <article className={styles.page}>
      <Container>
        <Link href="/projects" className={styles.backLink}>
          Back to Projects
        </Link>

        <header className={styles.header}>
          <div className={styles.meta}>
            <span>{work.role}</span>
            <span className={styles.year}>{work.year}</span>
          </div>
          <h1 className={styles.title}>{work.title}</h1>
        </header>

        {isPosterSidebarLayout ? (
          <div className={styles.portraitLayout}>
            <div
              className={
                isSquare
                  ? styles.squarePosterFrame
                  : styles.portraitPosterFrame
              }
            >
              <Image
                src={work.poster.src}
                alt={work.poster.alt}
                width={work.poster.width}
                height={work.poster.height}
                priority
                sizes={
                  isSquare
                    ? "(max-width: 1023px) 100vw, 440px"
                    : "(max-width: 1023px) 100vw, 400px"
                }
                className={styles.portraitPoster}
              />
            </div>

            <div className={styles.portraitDetails}>
              <div className={styles.summaryBlock}>
                <h2 className={styles.sectionTitle}>Sequence overview</h2>
                <p className={styles.summary}>{work.summary}</p>
              </div>

              <aside
                className={styles.creditsCard}
                aria-labelledby="credits-heading"
              >
                <h2 id="credits-heading" className={styles.sectionTitle}>
                  Verified credits
                </h2>
                <dl className={styles.creditList}>
                  {work.verifiedCredits.map((credit) => (
                    <div key={credit.label} className={styles.creditRow}>
                      <dt className={styles.creditLabel}>{credit.label}</dt>
                      <dd className={styles.creditValue}>{credit.value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.mediaSection}>
              <Showreel
                title={work.title}
                poster={work.poster}
                videoUrl={work.mediaUrl}
                captionsUrl={work.captionsUrl}
              />
            </div>

            <div className={styles.contentGrid}>
              <div className={styles.summaryBlock}>
                <h2 className={styles.sectionTitle}>Sequence overview</h2>
                <p className={styles.summary}>{work.summary}</p>
              </div>

              <aside
                className={styles.creditsCard}
                aria-labelledby="credits-heading"
              >
                <h2 id="credits-heading" className={styles.sectionTitle}>
                  Verified credits
                </h2>
                <dl className={styles.creditList}>
                  {work.verifiedCredits.map((credit) => (
                    <div key={credit.label} className={styles.creditRow}>
                      <dt className={styles.creditLabel}>{credit.label}</dt>
                      <dd className={styles.creditValue}>{credit.value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            </div>
          </>
        )}

        <nav className={styles.footerNav} aria-label="Project navigation">
          <div className={styles.adjacentLinks}>
            {previous && (
              <Button href={`/works/${previous.slug}`} variant="secondary">
                Previous: {previous.title}
              </Button>
            )}
            {next && (
              <Button href={`/works/${next.slug}`} variant="secondary">
                Next: {next.title}
              </Button>
            )}
          </div>

          <Button href={`mailto:${profile.email}`} variant="primary">
            Inquire about this work
          </Button>
        </nav>
      </Container>
    </article>
  );
}
