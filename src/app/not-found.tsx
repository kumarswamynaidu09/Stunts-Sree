import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrapper} aria-labelledby="not-found-heading">
      <Container>
        <div className={styles.card}>
          <p className={styles.code}>404</p>
          <h1 id="not-found-heading" className={styles.heading}>
            Page not found
          </h1>
          <p className={styles.body}>
            The requested project or page does not exist or may have moved. Browse the selected
            works or return to the homepage.
          </p>
          <div className={styles.actions}>
            <Button href="/" variant="primary">
              Return home
            </Button>
            <Button href="/#works" variant="secondary">
              View Works
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
