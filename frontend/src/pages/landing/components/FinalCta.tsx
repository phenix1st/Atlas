import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './FinalCta.module.css';

export function FinalCta() {
  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className="container">
        <div className={styles.card}>
          <div className={styles.content}>
            <h2 id="cta-heading" className={styles.heading}>
              Make your operations work smarter.
            </h2>
            <p className={styles.description}>
              Join forward-thinking supply chain teams preparing to unify
              inventory, logistics, suppliers, and predictive intelligence inside
              ATLAS.
            </p>
            <div className={styles.actions}>
              <Link to="/signup" className={styles.primaryBtn}>
                Get early access
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/login" className={styles.secondaryBtn}>
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
