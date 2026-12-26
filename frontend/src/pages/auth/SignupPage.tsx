import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { AtlasLogo } from '../../components/common/AtlasLogo';
import { useAuth } from '../../context/AuthContext';
import type { ApiErrorShape } from '../../services/apiClient';
import type { UserRole } from '../../types/auth';
import styles from './AuthPages.module.css';

export function SignupPage() {
  const { signup, enterDemoWorkspace, isLoading } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [role, setRole] = useState<UserRole>('supply_chain_manager');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!acceptTerms) {
      setError('Please accept the terms of service to continue.');
      return;
    }

    try {
      await signup({
        fullName,
        email,
        password,
        confirmPassword,
        companyName,
        role,
        acceptTerms,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const apiErr = err as ApiErrorShape;
      setError(apiErr.message ?? 'Registration failed.');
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
            Build a smarter
            <br />
            <span className={styles.brandAccent}>operations hub.</span>
          </h1>
          <p className={styles.brandDesc}>
            Unify inventory, purchase orders, logistics, and supplier
            performance across your warehouses with ATLAS.
          </p>
        </div>
        <p className={styles.brandFoot}>
          ATLAS ERP · Prepared for FastAPI &amp; PostgreSQL multi-tenant auth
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
            <h2 className={styles.title}>Get early access</h2>
            <p className={styles.subtitle}>
              Create your ATLAS organization account.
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
              <label htmlFor="signup-name" className={styles.label}>
                Full name
              </label>
              <input
                id="signup-name"
                type="text"
                className={styles.input}
                placeholder="Jane Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="signup-email" className={styles.label}>
                Work email
              </label>
              <input
                id="signup-email"
                type="email"
                className={styles.input}
                placeholder="jane@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="signup-company" className={styles.label}>
                  Company name
                </label>
                <input
                  id="signup-company"
                  type="text"
                  className={styles.input}
                  placeholder="Acme Logistics"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="signup-role" className={styles.label}>
                  Company role
                </label>
                <select
                  id="signup-role"
                  className={styles.select}
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                >
                  <option value="supply_chain_manager">
                    Supply Chain Manager
                  </option>
                  <option value="warehouse_operator">Warehouse Operator</option>
                  <option value="procurement_analyst">
                    Procurement Analyst
                  </option>
                  <option value="admin">Operations Admin</option>
                </select>
              </div>
            </div>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="signup-password" className={styles.label}>
                  Password
                </label>
                <input
                  id="signup-password"
                  type="password"
                  className={styles.input}
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="signup-confirm" className={styles.label}>
                  Confirm password
                </label>
                <input
                  id="signup-confirm"
                  type="password"
                  className={styles.input}
                  placeholder="Repeat password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <label className={styles.checkboxLabel} style={{ fontSize: '0.84rem' }}>
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
              />
              I agree to the terms of service and privacy policy.
            </label>

            <button
              type="submit"
              className={styles.submitBtn}
              disabled={isLoading}
            >
              {isLoading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <button
            type="button"
            className={styles.demoBtn}
            onClick={() => {
              enterDemoWorkspace();
              navigate('/dashboard', { replace: true });
            }}
          >
            Preview Demo Workspace
            <ArrowRight size={16} aria-hidden="true" />
          </button>

          <p className={styles.footerPrompt}>
            Already have an account?{' '}
            <Link to="/login" className={styles.link}>
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
