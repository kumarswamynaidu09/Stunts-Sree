import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getAllWorks, getProfile } from "@/lib/content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Verified feature filmography and scrolling movie showcase for Sree Stunt (Stunt Master Sree), cross-referenced with IMDb nm9951535.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: "/projects",
    title: "Projects — Sree Stunt",
    description:
      "Verified feature filmography and scrolling movie showcase for Sree Stunt (Stunt Master Sree), cross-referenced with IMDb nm9951535.",
    images: [
      {
        url: "/images/brand/og-preview.jpg",
        width: 1024,
        height: 537,
        type: "image/jpeg",
        alt: "Sree Stunt — Stunt Director & Action Choreographer filmography collage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects — Sree Stunt",
    description:
      "Verified feature filmography and scrolling movie showcase for Sree Stunt (Stunt Master Sree), cross-referenced with IMDb nm9951535.",
    images: ["/images/brand/og-preview.jpg"],
  },
};

export default function ProjectsPage() {
  const profile = getProfile();
  const works = getAllWorks();

  return (
    <div>
      <section className={styles.intro} aria-labelledby="projects-heading">
        <Container>
          <div className={styles.introTop}>
            <div className={styles.introCopy}>
              <h1 id="projects-heading" className={styles.pageTitle}>
                Projects
              </h1>
              <p className={styles.lead}>
                Scrolling showcase of verified feature films featuring stunt direction and action
                choreography by {profile.displayName}. Scroll through each movie page below or jump
                directly to a title.
              </p>
            </div>

            <div className={styles.introActions}>
              <Button href={profile.imdbUrl} external variant="primary">
                Verify on IMDb
              </Button>
              <Button href="/#contact" variant="secondary">
                Booking inquiries
              </Button>
            </div>
          </div>

          {works.length > 0 && (
            <nav className={styles.jumpNav} aria-label="Jump to movie project">
              <p className={styles.jumpLabel}>
                {works.length} verified feature film credits
              </p>
              <ul className={styles.jumpList}>
                {works.map((work) => (
                  <li key={work.slug}>
                    <a href={`#${work.slug}`} className={styles.jumpLink}>
                      <span>{work.title}</span>
                      <span className={styles.jumpYear}>{work.year}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </Container>
      </section>

      {works.map((work, index) => {
        const nextWork = works[index + 1];
        const paddedIndex = String(index + 1).padStart(2, "0");
        const paddedTotal = String(works.length).padStart(2, "0");
        const isAlt = index % 2 === 1;
        const isPortrait = work.poster.height > work.poster.width;
        const isSquare = work.poster.height === work.poster.width;
        const posterFrameClass = isPortrait
          ? styles.posterFramePortrait
          : isSquare
            ? styles.posterFrameSquare
            : styles.posterFrame;
        const gridClass =
          isPortrait || isSquare
            ? `${styles.movieGrid} ${styles.movieGridPortrait}`
            : styles.movieGrid;

        return (
          <section
            key={work.slug}
            id={work.slug}
            className={
              isAlt
                ? `${styles.movieSection} ${styles.movieSectionAlt}`
                : styles.movieSection
            }
            aria-labelledby={`movie-heading-${work.slug}`}
          >
            <Container>
              <div className={gridClass}>
                <div className={styles.posterColumn}>
                  <div className={posterFrameClass}>
                    <Image
                      src={work.poster.src}
                      alt={work.poster.alt}
                      width={work.poster.width}
                      height={work.poster.height}
                      priority={index === 0}
                      sizes={
                        isPortrait
                          ? "(max-width: 1023px) 380px, 380px"
                          : isSquare
                            ? "(max-width: 1023px) 440px, 440px"
                            : "(max-width: 1023px) 100vw, 50vw"
                      }
                      className={styles.poster}
                    />
                  </div>
                </div>

                <div className={styles.movieBody}>
                  <div className={styles.counterRow}>
                    <span className={styles.counter}>
                      {paddedIndex} / {paddedTotal}
                    </span>
                    <span className={styles.metaTag}>{work.year}</span>
                    {work.language && (
                      <span className={styles.metaTag}>{work.language}</span>
                    )}
                    <span className={styles.metaTag}>{work.role}</span>
                  </div>

                  <h2
                    id={`movie-heading-${work.slug}`}
                    className={styles.movieTitle}
                  >
                    {work.title}
                  </h2>

                  <p className={styles.movieSummary}>{work.summary}</p>

                  <dl className={styles.creditsGrid}>
                    {work.verifiedCredits.map((credit) => (
                      <div key={credit.label} className={styles.creditItem}>
                        <dt className={styles.creditLabel}>{credit.label}</dt>
                        <dd className={styles.creditValue}>{credit.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className={styles.movieActions}>
                    <Button href={`/works/${work.slug}`} variant="primary">
                      Open movie page
                    </Button>
                    {work.imdbUrl && (
                      <Button href={work.imdbUrl} external variant="secondary">
                        IMDb profile
                      </Button>
                    )}
                    {nextWork ? (
                      <Button href={`#${nextWork.slug}`} variant="ghost">
                        Next: {nextWork.title}
                      </Button>
                    ) : (
                      <Button href="#projects-heading" variant="ghost">
                        Back to top
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
