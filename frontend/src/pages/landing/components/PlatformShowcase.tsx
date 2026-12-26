import { Fragment } from 'react';
import {
  ArrowRight,
  ClipboardList,
  Factory,
  Package,
  Ship,
  Users,
  Warehouse,
} from 'lucide-react';
import { SUPPLY_CHAIN_STAGES } from '../../../data/landingData';
import type { SupplyChainStage } from '../../../types/landing';
import styles from './PlatformShowcase.module.css';

function StageIcon({ icon }: { icon: SupplyChainStage['icon'] }) {
  switch (icon) {
    case 'factory':
      return <Factory size={22} />;
    case 'clipboard':
      return <ClipboardList size={22} />;
    case 'warehouse':
      return <Warehouse size={22} />;
    case 'package':
      return <Package size={22} />;
    case 'ship':
      return <Ship size={22} />;
    case 'users':
      return <Users size={22} />;
  }
}

export function PlatformShowcase() {
  return (
    <section
      id="platform"
      className={styles.section}
      aria-labelledby="platform-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Connected Architecture</span>
          <h2 id="platform-heading" className={styles.heading}>
            One continuous flow from supplier to customer
          </h2>
          <p className={styles.subheading}>
            ATLAS connects every operational stage into a single shared data
            model—so procurement, warehouse, logistics, and leadership teams
            always work from the same truth.
          </p>
        </div>

        <div className={styles.flowContainer} role="list" aria-label="End-to-end supply chain flow">
          {SUPPLY_CHAIN_STAGES.map((stage, index) => (
            <Fragment key={stage.id}>
              <div className={styles.stageCard} role="listitem">
                <div className={styles.stageHeader}>
                  <span className={styles.step}>{stage.step}</span>
                  <span className={styles.iconWrap} aria-hidden="true">
                    <StageIcon icon={stage.icon} />
                  </span>
                </div>
                <h3 className={styles.stageTitle}>{stage.title}</h3>
                <p className={styles.stageSubtitle}>{stage.subtitle}</p>
              </div>
              {index < SUPPLY_CHAIN_STAGES.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  <ArrowRight size={18} />
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <div className={styles.intelligenceBar}>
          <span className={styles.barLabel}>ATLAS Intelligence Layer</span>
          <p className={styles.barText}>
            Shared telemetry across all six stages powers demand forecasting,
            stockout prevention, supplier risk scoring, and operational decision
            support.
          </p>
        </div>
      </div>
    </section>
  );
}
