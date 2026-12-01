import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { Profile } from "@/types/portfolio";
import styles from "./About.module.css";

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <Container>
        <div className={styles.grid}>
          <div className={styles.portraitFrame}>
            <Image
              src={profile.portrait.src}
              alt={profile.portrait.alt}
              width={profile.portrait.width}
              height={profile.portrait.height}
              className={styles.portrait}
              sizes="(max-width: 1023px) 100vw, 460px"
            />
          </div>

          <div className={styles.details}>
            <h2 id="about-heading" className={styles.heading}>
              About
            </h2>

            <div className={styles.bioList}>
              {profile.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {profile.specialties.length > 0 && (
              <div className={styles.subSection}>
                <h3 className={styles.subHeading}>Core specialties</h3>
                <ul className={styles.specialtyList}>
                  {profile.specialties.map((specialty) => (
                    <li key={specialty} className={styles.specialtyItem}>
                      {specialty}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {profile.verifiedAchievements.length > 0 && (
              <div className={styles.subSection}>
                <h3 className={styles.subHeading}>Credentials &amp; notes</h3>
                <ul className={styles.achievementList}>
                  {profile.verifiedAchievements.map((item) => (
                    <li key={item} className={styles.achievementItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
