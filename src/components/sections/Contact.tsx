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

          <dl className={styles.details}>
            <div className={styles.detailItem}>
              <dt className={styles.detailLabel}>Contact</dt>
              <dd className={styles.detailValue}>{profile.contactName}</dd>
            </div>
            <div className={styles.detailItem}>
              <dt className={styles.detailLabel}>Email</dt>
              <dd className={styles.detailValue}>
                <a href={`mailto:${profile.email}`} className={styles.emailText}>
                  {profile.email}
                </a>
              </dd>
            </div>
          </dl>

          <div className={styles.actions}>
            <Button href={`mailto:${profile.email}`} variant="primary">
              Email {profile.contactName}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
