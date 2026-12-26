import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { AtlasLogo } from '../../components/common/AtlasLogo';
import { authService } from '../../services/authService';
import type { ApiErrorShape } from '../../services/apiClient';
import styles from './AuthPages.module.css';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await authService.requestPasswordReset(email);
      setSubmitted(true);
    } catch (err) {
      const apiErr = err as ApiErrorShape;
      setError(apiErr.message ?? 'Could not request password reset.');
    } finally {
      setLoading(false);
    }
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
            Account
            <br />
            <span className={styles.brandAccent}>recovery.</span>
          </h1>
          <p className={styles.brandDesc}>
            Enter the work email associated with your ATLAS account to request a
            secure password reset link once the FastAPI backend is connected.
          </p>
        </div>
        <p className={styles.brandFoot}>ATLAS ERP · Security &amp; Access</p>
      </aside>

      <main className={styles.formPanel}>
        <div className={styles.card}>
          <div className={styles.mobileBrand}>
            <Link to="/">
              <AtlasLogo size="sm" />
            </Link>
          </div>

          <div className={styles.header}>
            <h2 className={styles.title}>Reset password</h2>
            <p className={styles.subtitle}>
              We&apos;ll send reset instructions to your work email.
            </p>
          </div>

          {error && (
            <div className={styles.errorBox} role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          {submitted ? (
            <div className={styles.successBox} role="status">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>
                If an account exists for <strong>{email}</strong>, password
                reset instructions have been dispatched.
              </span>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.field}>
                <label htmlFor="reset-email" className={styles.label}>
                  Work email
                </label>
                <input
                  id="reset-email"
                  type="email"
                  className={styles.input}
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send reset instructions'}
              </button>
            </form>
          )}

          <p className={styles.footerPrompt}>
            <Link
              to="/login"
              className={styles.link}
              style={{ inlineSize: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <ArrowLeft size={15} />
              Back to sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
