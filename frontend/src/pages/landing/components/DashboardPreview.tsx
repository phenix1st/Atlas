import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  TrendingUp,
} from 'lucide-react';
import {
  PREVIEW_ALERTS,
  PREVIEW_METRICS,
  PREVIEW_PERFORMANCE_DATA,
} from '../../../data/landingData';
import type { AlertSeverity } from '../../../types/landing';
import styles from './DashboardPreview.module.css';

function AlertIcon({ severity }: { severity: AlertSeverity }) {
  switch (severity) {
    case 'success':
      return <CheckCircle2 size={14} />;
    case 'warning':
      return <AlertTriangle size={14} />;
    case 'danger':
      return <Clock size={14} />;
    default:
      return <Info size={14} />;
  }
}

export function DashboardPreview() {
  return (
    <div
      className={styles.previewShell}
      role="region"
      aria-label="ATLAS Control Tower interactive preview using sample data"
    >
      <div className={styles.topBar}>
        <div className={styles.windowMeta}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span className={styles.windowTitle}>ATLAS Control Tower</span>
        </div>
        <span className={styles.sampleBadge}>Sample data</span>
      </div>

      <div className={styles.metricsRow}>
        {PREVIEW_METRICS.map((metric) => (
          <div key={metric.id} className={styles.metricCard}>
            <span className={styles.metricLabel}>{metric.label}</span>
            <strong className={styles.metricValue}>{metric.value}</strong>
            <span
              className={`${styles.metricDelta} ${
                metric.deltaTone === 'positive'
                  ? styles.deltaPositive
                  : styles.deltaNeutral
              }`}
            >
              {metric.deltaTone === 'positive' && <TrendingUp size={12} />}
              {metric.delta}
            </span>
          </div>
        ))}
      </div>

      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <div>
            <h3 className={styles.chartTitle}>Supply Chain Performance</h3>
            <p className={styles.chartSubtitle}>
              Fulfillment rate &amp; inventory health (%)
            </p>
          </div>
          <div className={styles.legend}>
            <span className={styles.legendItem}>
              <span className={`${styles.legendDot} ${styles.dotPrimary}`} />
              Fulfillment
            </span>
            <span className={styles.legendItem}>
              <span className={`${styles.legendDot} ${styles.dotSuccess}`} />
              Health
            </span>
          </div>
        </div>

        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart
              data={PREVIEW_PERFORMANCE_DATA}
              margin={{ top: 8, right: 6, left: -24, bottom: 0 }}
            >
              <defs>
                <linearGradient id="atlasFulfillment" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3788F5" stopOpacity={0.32} />
                  <stop offset="95%" stopColor="#3788F5" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="atlasHealth" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#52D6A0" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#52D6A0" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke="rgba(145, 161, 181, 0.1)"
                strokeDasharray="3 3"
                vertical={false}
              />
              <XAxis
                dataKey="period"
                tick={{ fill: '#91A1B5', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[80, 100]}
                tick={{ fill: '#64758B', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#101B2C',
                  border: '1px solid rgba(145, 161, 181, 0.25)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#EDF2FA',
                }}
              />
              <Area
                type="monotone"
                dataKey="fulfillment"
                name="Fulfillment %"
                stroke="#3788F5"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#atlasFulfillment)"
              />
              <Area
                type="monotone"
                dataKey="inventoryHealth"
                name="Inventory Health %"
                stroke="#52D6A0"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#atlasHealth)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={styles.alertsCard}>
        <div className={styles.alertsHeader}>
          <span className={styles.alertsTitle}>Recent Operational Alerts</span>
          <span className={styles.alertsCount}>3 active</span>
        </div>
        <ul className={styles.alertsList}>
          {PREVIEW_ALERTS.map((alert) => (
            <li key={alert.id} className={styles.alertItem}>
              <span
                className={`${styles.alertIcon} ${styles[`severity_${alert.severity}`]}`}
                aria-hidden="true"
              >
                <AlertIcon severity={alert.severity} />
              </span>
              <div className={styles.alertBody}>
                <span className={styles.alertName}>{alert.title}</span>
                <span className={styles.alertDetail}>{alert.detail}</span>
              </div>
              <span className={styles.alertTime}>{alert.timestamp}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
