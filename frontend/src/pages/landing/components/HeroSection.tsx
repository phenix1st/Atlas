import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { DashboardPreview } from './DashboardPreview';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            Intelligent ERP &amp; Supply Chain Platform
          </div>

          <h1 id="hero-heading" className={styles.title}>
            Your supply chain.
            <br />
            <span className={styles.titleAccent}>Under control.</span>
          </h1>

          <p className={styles.description}>
            One intelligent platform to manage inventory, monitor logistics,
            evaluate suppliers and make decisions with confidence.
          </p>

          <div className={styles.actions}>
            <Link to="/signup" className={styles.primaryCta}>
              Get early access
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#platform" className={styles.secondaryCta}>
              <Compass size={18} aria-hidden="true" />
              Explore the platform
            </a>
          </div>

          <p className={styles.footnote}>
            Built for distributors, wholesalers, and modern manufacturing teams.
          </p>
        </div>

        <div className={styles.visual}>
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
