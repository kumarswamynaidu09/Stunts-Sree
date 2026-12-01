import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Profile } from "@/types/portfolio";
import styles from "./Hero.module.css";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.mediaBackdrop} aria-hidden="true">
        <Image
          src={profile.heroPoster.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.poster}
        />
      </div>
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.bottomFade} aria-hidden="true" />

      <Container className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.role}>{profile.role}</p>
          <h1 id="hero-heading" className={styles.headline}>
            {profile.displayName}
          </h1>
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
      </Container>
    </section>
  );
}
