import { Link } from 'react-router-dom';
import { AtlasLogo } from '../../../components/common/AtlasLogo';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link to="/" aria-label="ATLAS Home">
              <AtlasLogo size="sm" />
            </Link>
            <p className={styles.tagline}>
              Your supply chain. Under control. Intelligent ERP and supply chain
              management built for operational clarity.
            </p>
          </div>

          <div className={styles.linkCol}>
            <h3 className={styles.colTitle}>Product</h3>
            <ul className={styles.linkList}>
              <li>
                <a href="#platform">Platform</a>
              </li>
              <li>
                <a href="#features">Solutions</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
            </ul>
          </div>

          <div className={styles.linkCol}>
            <h3 className={styles.colTitle}>Account</h3>
            <ul className={styles.linkList}>
              <li>
                <Link to="/login">Sign in</Link>
              </li>
              <li>
                <Link to="/signup">Get early access</Link>
              </li>
            </ul>
          </div>

          <div className={styles.linkCol}>
            <h3 className={styles.colTitle}>Company &amp; Legal</h3>
            <ul className={styles.linkList}>
              <li>
                <span className={styles.placeholder}>
                  Contact (hello@atlas-erp.example)
                </span>
              </li>
              <li>
                <span className={styles.placeholder}>
                  Privacy policy (coming soon)
                </span>
              </li>
              <li>
                <span className={styles.placeholder}>
                  Terms of service (coming soon)
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {year} ATLAS Platform. All rights reserved.
          </p>
          <p className={styles.disclaimer}>
            Preview metrics displayed on this page use illustrative sample data.
          </p>
        </div>
      </div>
    </footer>
  );
}
