import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  CRITICAL_ALERTS,
  DASHBOARD_KPIS,
  INVENTORY_PERFORMANCE,
  SHIPMENT_STATUS_DATA,
  UPCOMING_DELIVERIES,
} from '../../data/dashboardData';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div>
          <h2 className={styles.bannerTitle}>Control Tower</h2>
          <p className={styles.bannerSub}>
            Real-time operational summary across warehouses, shipments, and
            suppliers.
          </p>
        </div>
        <span className={styles.mockPill}>Mock data · API ready</span>
      </div>

      <section className={styles.kpiGrid} aria-label="Key performance indicators">
        {DASHBOARD_KPIS.map((kpi) => (
          <article key={kpi.id} className={styles.kpiCard}>
            <span className={styles.kpiLabel}>{kpi.label}</span>
            <strong className={styles.kpiValue}>{kpi.value}</strong>
            <span className={`${styles.kpiTrend} ${styles[`tone_${kpi.tone}`]}`}>
              {kpi.tone === 'positive' && <TrendingUp size={13} />}
              {kpi.tone === 'danger' && <TrendingDown size={13} />}
              {kpi.trend}
            </span>
          </article>
        ))}
      </section>

      <section className={styles.chartsGrid}>
        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h3 className={styles.panelTitle}>Inventory Performance</h3>
              <p className={styles.panelSub}>
                Total stock value ($M) over the last 6 months
              </p>
            </div>
          </div>
          <div className={styles.chartWrap}>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart
                data={INVENTORY_PERFORMANCE}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3788F5" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#3788F5" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="rgba(145, 161, 181, 0.1)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#91A1B5', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#64758B', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${v}M`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101B2C',
                    border: '1px solid rgba(145, 161, 181, 0.25)',
                    borderRadius: '8px',
                    color: '#EDF2FA',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="stockValue"
                  name="Stock Value ($M)"
                  stroke="#3788F5"
                  strokeWidth={2.2}
                  fill="url(#invGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h3 className={styles.panelTitle}>Shipment Status</h3>
              <p className={styles.panelSub}>142 active shipments</p>
            </div>
          </div>
          <div className={styles.donutLayout}>
            <div className={styles.donutWrap}>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={SHIPMENT_STATUS_DATA}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={82}
                    paddingAngle={3}
                  >
                    {SHIPMENT_STATUS_DATA.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#101B2C',
                      border: '1px solid rgba(145, 161, 181, 0.25)',
                      borderRadius: '8px',
                      color: '#EDF2FA',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className={styles.legendList}>
              {SHIPMENT_STATUS_DATA.map((item) => (
                <li key={item.name} className={styles.legendRow}>
                  <span className={styles.legendLeft}>
                    <span
                      className={styles.legendSwatch}
                      style={{ backgroundColor: item.color }}
                    />
                    {item.name}
                  </span>
                  <strong className={styles.legendVal}>{item.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </section>

      <section className={styles.bottomGrid}>
        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h3 className={styles.panelTitle}>Upcoming Deliveries</h3>
              <p className={styles.panelSub}>Next scheduled inbound arrivals</p>
            </div>
          </div>
          <div className={styles.tableScroll}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Route</th>
                  <th>Carrier</th>
                  <th>ETA</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {UPCOMING_DELIVERIES.map((row) => (
                  <tr key={row.id}>
                    <td className={styles.monoCell}>{row.reference}</td>
                    <td>
                      {row.origin} → {row.destination}
                    </td>
                    <td>{row.carrier}</td>
                    <td>{row.eta}</td>
                    <td>
                      <span
                        className={`${styles.statusBadge} ${
                          row.status === 'On Time'
                            ? styles.badgeSuccess
                            : row.status === 'Arriving'
                              ? styles.badgeInfo
                              : styles.badgeDanger
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className={styles.panel}>
          <div className={styles.panelHeader}>
            <div>
              <h3 className={styles.panelTitle}>Critical Alerts</h3>
              <p className={styles.panelSub}>Items requiring attention</p>
            </div>
          </div>
          <ul className={styles.alertList}>
            {CRITICAL_ALERTS.map((alert) => (
              <li key={alert.id} className={styles.alertItem}>
                <span
                  className={`${styles.alertIcon} ${
                    styles[`alert_${alert.severity}`]
                  }`}
                >
                  {alert.severity === 'success' ? (
                    <CheckCircle2 size={16} />
                  ) : alert.severity === 'warning' ? (
                    <Clock size={16} />
                  ) : (
                    <AlertTriangle size={16} />
                  )}
                </span>
                <div className={styles.alertBody}>
                  <span className={styles.alertTitle}>{alert.title}</span>
                  <span className={styles.alertMeta}>{alert.meta}</span>
                </div>
                <span className={styles.alertTime}>{alert.time}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
