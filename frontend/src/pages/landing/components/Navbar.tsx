import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AtlasLogo } from '../../../components/common/AtlasLogo';
import { LANDING_NAV_LINKS } from '../../../data/landingData';
import styles from './Navbar.module.css';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} aria-label="ATLAS Home">
          <AtlasLogo />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {LANDING_NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.desktopActions}>
          <Link to="/login" className={styles.signInBtn}>
            Sign in
          </Link>
          <Link to="/signup" className={styles.ctaBtn}>
            Get early access
          </Link>
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-nav-menu" className={styles.mobileMenu}>
          <div className={`container ${styles.mobileMenuInner}`}>
            <nav aria-label="Mobile navigation" className={styles.mobileLinks}>
              {LANDING_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={styles.mobileNavLink}
                  onClick={handleNavClick}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className={styles.mobileActions}>
              <Link
                to="/login"
                className={styles.mobileSignIn}
                onClick={handleNavClick}
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className={styles.mobileCta}
                onClick={handleNavClick}
              >
                Get early access
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
