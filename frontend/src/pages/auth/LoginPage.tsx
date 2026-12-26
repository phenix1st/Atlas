import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { AtlasLogo } from '../../components/common/AtlasLogo';
import { useAuth } from '../../context/AuthContext';
import type { ApiErrorShape } from '../../services/apiClient';
import styles from './AuthPages.module.css';

export function LoginPage() {
  const { login, enterDemoWorkspace, isLoading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      await login({ email, password, rememberMe });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const apiErr = err as ApiErrorShape;
      setError(apiErr.message ?? 'Sign in failed. Please check your credentials.');
    }
  };

  const handleDemoEnter = () => {
    enterDemoWorkspace();
    navigate('/dashboard', { replace: true });
  };

  return (
    <div className={styles.page}>
      <aside className={styles.brandPanel} aria-label="ATLAS overview">
        <div className={styles.brandTop}>
          <Link to="/" aria-label="Back to ATLAS home">
            <AtlasLogo />
          </Link>
        </div>
        <div className={styles.brandBody}>
          <h1 className={styles.brandTitle}>
            Your supply chain.
            <br />
            <span className={styles.brandAccent}>Under control.</span>
          </h1>
          <p className={styles.brandDesc}>
            Sign in to access your Control Tower, monitor warehouse inventory,
            track inbound logistics, evaluate suppliers, and act on predictive
            intelligence.
          </p>
        </div>
        <p className={styles.brandFoot}>
          ATLAS ERP · Multi-warehouse Supply Chain Intelligence
        </p>
      </aside>

      <main className={styles.formPanel}>
        <div className={styles.card}>
          <div className={styles.mobileBrand}>
            <Link to="/">
              <AtlasLogo size="sm" />
            </Link>
          </div>

          <div className={styles.header}>
            <h2 className={styles.title}>Sign in</h2>
            <p className={styles.subtitle}>
              Enter your workspace credentials to continue.
            </p>
          </div>

          {error && (
            <div className={styles.errorBox} role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="login-email" className={styles.label}>
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                className={styles.input}
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="login-password" className={styles.label}>
                Password
              </label>
              <div className={styles.inputWrap}>
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`${styles.input} ${styles.inputWithToggle}`}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.togglePw}
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className={styles.optionsRow}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Remember me
              </label>
              <Link to="/forgot-password" className={styles.link}>
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <div className={styles.divider}>Or</div>

          <button
            type="button"
            className={styles.demoBtn}
            onClick={handleDemoEnter}
          >
            Explore Demo Workspace
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <p className={styles.demoNote}>
            Backend API authentication is prepared for FastAPI integration. Demo
            mode opens the private ERP UI with clearly labeled sample data.
          </p>

          <p className={styles.footerPrompt}>
            Don&apos;t have an account?{' '}
            <Link to="/signup" className={styles.link}>
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
