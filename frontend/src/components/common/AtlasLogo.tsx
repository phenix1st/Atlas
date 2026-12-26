import styles from './AtlasLogo.module.css';

interface AtlasLogoProps {
  size?: 'sm' | 'md';
}

export function AtlasLogo({ size = 'md' }: AtlasLogoProps) {
  return (
    <span className={`${styles.logo} ${size === 'sm' ? styles.sm : ''}`}>
      <svg
        className={styles.mark}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="8"
          fill="#101B2C"
          stroke="rgba(101, 170, 255, 0.38)"
          strokeWidth="1.2"
        />
        <path
          d="M16 6.5L24.5 23.5H20.6L16 14.2L11.4 23.5H7.5L16 6.5Z"
          fill="#3788F5"
        />
        <path
          d="M12.6 19.5H19.4L20.8 22.3H11.2L12.6 19.5Z"
          fill="#65AAFF"
        />
      </svg>
      <span className={styles.wordmark}>ATLAS</span>
    </span>
  );
}
