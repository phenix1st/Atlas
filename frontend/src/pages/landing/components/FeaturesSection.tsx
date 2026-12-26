import {
  Boxes,
  Check,
  ShieldCheck,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { FEATURE_ITEMS } from '../../../data/landingData';
import type { FeatureItem } from '../../../types/landing';
import styles from './FeaturesSection.module.css';

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  switch (icon) {
    case 'boxes':
      return <Boxes size={22} />;
    case 'truck':
      return <Truck size={22} />;
    case 'shield':
      return <ShieldCheck size={22} />;
    case 'trending':
      return <TrendingUp size={22} />;
  }
}

export function FeaturesSection() {
  return (
    <section
      id="features"
      className={styles.section}
      aria-labelledby="features-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Core Capabilities</span>
          <h2 id="features-heading" className={styles.heading}>
            Operational clarity across every link in your supply chain
          </h2>
          <p className={styles.subheading}>
            ATLAS brings inventory, logistics, supplier evaluation, and
            predictive planning into one cohesive enterprise system.
          </p>
        </div>

        <div className={styles.grid}>
          {FEATURE_ITEMS.map((feature) => (
            <article
              key={feature.id}
              className={`${styles.card} ${styles[`accent_${feature.accent}`]}`}
            >
              <div className={styles.cardTop}>
                <div className={styles.iconBox} aria-hidden="true">
                  <FeatureIcon icon={feature.icon} />
                </div>
                <span className={styles.tag}>{feature.tag}</span>
              </div>

              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>

              <ul className={styles.highlights}>
                {feature.highlights.map((highlight) => (
                  <li key={highlight} className={styles.highlightItem}>
                    <Check size={15} className={styles.checkIcon} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
