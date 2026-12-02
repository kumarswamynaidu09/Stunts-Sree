import { ScyteProductCredit } from "@/components/layout/ScyteProductCredit";
import { Container } from "@/components/ui/Container";
import type { Profile } from "@/types/portfolio";
import styles from "./Footer.module.css";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.topRow}>
          <div className={styles.brand}>
            <span className={styles.wordmark}>{profile.wordmark}</span>
            <span className={styles.role}>{profile.role}</span>
          </div>

          <ul className={styles.links} aria-label="Direct contact and social links">
            <li>
              <a href={`mailto:${profile.email}`} className={styles.link}>
                {profile.email}
              </a>
            </li>
            {profile.socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.bottomRow}>
          <p>
            &copy; {currentYear} {profile.displayName}. All rights reserved.
          </p>
          <p>{profile.location}</p>
        </div>

        <ScyteProductCredit />
      </Container>
    </footer>
  );
}
