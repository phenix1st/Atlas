import { Layers } from 'lucide-react';
import styles from './ModulePlaceholder.module.css';

interface ModulePlaceholderProps {
  title: string;
  description: string;
  stageLabel: string;
}

export function ModulePlaceholder({
  title,
  description,
  stageLabel,
}: ModulePlaceholderProps) {
  return (
    <div className={styles.card}>
      <div className={styles.iconBox}>
        <Layers size={24} />
      </div>
      <span className={styles.stageBadge}>{stageLabel}</span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.desc}>{description}</p>
    </div>
  );
}
