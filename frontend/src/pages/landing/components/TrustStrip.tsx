import { BarChart3, Cpu, Eye, Layers } from 'lucide-react';
import { TRUST_PROPOSITIONS } from '../../../data/landingData';
import type { TrustProposition } from '../../../types/landing';
import styles from './TrustStrip.module.css';

function TrustIcon({ icon }: { icon: TrustProposition['icon'] }) {
  switch (icon) {
    case 'layers':
      return <Layers size={20} />;
    case 'eye':
      return <Eye size={20} />;
    case 'chart':
      return <BarChart3 size={20} />;
    case 'cpu':
      return <Cpu size={20} />;
  }
}

export function TrustStrip() {
  return (
    <section
      id="about"
      className={styles.section}
      aria-label="Core value propositions"
    >
      <div className="container">
        <div className={styles.grid}>
          {TRUST_PROPOSITIONS.map((item) => (
            <div key={item.id} className={styles.item}>
              <div className={styles.iconWrap} aria-hidden="true">
                <TrustIcon icon={item.icon} />
              </div>
              <div>
                <h2 className={styles.title}>{item.title}</h2>
                <p className={styles.description}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
