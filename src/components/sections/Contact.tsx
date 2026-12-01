import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { Profile } from "@/types/portfolio";
import styles from "./Contact.module.css";

interface ContactProps {
  profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <Container>
        <div className={styles.panel}>
          <div className={styles.copy}>
            <h2 id="contact-heading" className={styles.heading}>
              Direct Inquiries
            </h2>
            <p className={styles.statement}>{profile.contactStatement}</p>
          </div>

          <div className={styles.actions}>
            <Button href={`mailto:${profile.email}`} variant="primary">
              Email for bookings
            </Button>
            <a href={`mailto:${profile.email}`} className={styles.emailText}>
              {profile.email}
            </a>
          </div>

          {profile.socials.length > 0 && (
            <div className={styles.socialsRow}>
              <span className={styles.socialLabel}>Verified profiles</span>
              <ul className={styles.socialList}>
                {profile.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialLink}
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
