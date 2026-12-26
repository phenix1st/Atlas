import { useState, type ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Bell,
  Boxes,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Cpu,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  ShieldCheck,
  TrendingUp,
  Truck,
  User,
  Warehouse,
  X,
} from 'lucide-react';
import { AtlasLogo } from '../../components/common/AtlasLogo';
import { useAuth } from '../../context/AuthContext';
import styles from './AppLayout.module.css';

interface NavGroup {
  label: string;
  items: {
    to: string;
    label: string;
    icon: typeof LayoutDashboard;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Main',
    items: [
      { to: '/dashboard', label: 'Control Tower', icon: LayoutDashboard },
      { to: '/overview', label: 'Overview', icon: Activity },
    ],
  },
  {
    label: 'Operations',
    items: [
      { to: '/inventory', label: 'Inventory', icon: Boxes },
      { to: '/logistics', label: 'Logistics', icon: Truck },
      { to: '/purchase-orders', label: 'Purchase Orders', icon: ClipboardList },
      { to: '/warehouses', label: 'Warehouses', icon: Warehouse },
    ],
  },
  {
    label: 'Partners',
    items: [{ to: '/suppliers', label: 'Suppliers', icon: ShieldCheck }],
  },
  {
    label: 'Intelligence',
    items: [
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
      { to: '/forecasting', label: 'Forecasting', icon: TrendingUp },
      { to: '/decision-engine', label: 'Decision Engine', icon: Cpu },
    ],
  },
  {
    label: 'System',
    items: [
      { to: '/settings', label: 'Settings', icon: Settings },
      { to: '/profile', label: 'Profile', icon: User },
    ],
  },
];

const ROUTE_TITLES: Record<string, { title: string; section: string }> = {
  '/dashboard': { title: 'Control Tower', section: 'Main' },
  '/overview': { title: 'Overview', section: 'Main' },
  '/inventory': { title: 'Inventory', section: 'Operations' },
  '/logistics': { title: 'Logistics', section: 'Operations' },
  '/purchase-orders': { title: 'Purchase Orders', section: 'Operations' },
  '/warehouses': { title: 'Warehouses', section: 'Operations' },
  '/suppliers': { title: 'Suppliers', section: 'Partners' },
  '/analytics': { title: 'Analytics', section: 'Intelligence' },
  '/forecasting': { title: 'Forecasting', section: 'Intelligence' },
  '/decision-engine': { title: 'Decision Engine', section: 'Intelligence' },
  '/settings': { title: 'Settings', section: 'System' },
  '/profile': { title: 'Profile', section: 'System' },
};

export function AppLayout({ children }: { children: ReactNode }) {
  const { user, isDemoMode, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const meta = ROUTE_TITLES[location.pathname] ?? {
    title: 'ATLAS ERP',
    section: 'Workspace',
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className={styles.shell}>
      {mobileOpen && (
        <div
          className={styles.backdrop}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${
          mobileOpen ? styles.mobileOpen : ''
        }`}
        aria-label="Workspace navigation"
      >
        <div className={styles.sidebarHeader}>
          {!collapsed && <AtlasLogo size="sm" />}
          {collapsed && (
            <span className={styles.collapsedMark} aria-label="ATLAS">
              A
            </span>
          )}
          <button
            type="button"
            className={styles.collapseBtn}
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
          <button
            type="button"
            className={styles.mobileCloseBtn}
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav className={styles.navScroll}>
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className={styles.navGroup}>
              {!collapsed && (
                <span className={styles.groupLabel}>{group.label}</span>
              )}
              <ul className={styles.navList}>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `${styles.navItem} ${isActive ? styles.active : ''}`
                        }
                        title={collapsed ? item.label : undefined}
                        onClick={() => setMobileOpen(false)}
                      >
                        <Icon size={18} className={styles.navIcon} />
                        {!collapsed && (
                          <span className={styles.navText}>{item.label}</span>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <button
            type="button"
            className={styles.logoutBtn}
            onClick={handleLogout}
            title={collapsed ? 'Logout' : undefined}
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className={styles.mainColumn}>
        <header className={styles.topbar}>
          <div className={styles.topbarLeft}>
            <button
              type="button"
              className={styles.mobileMenuBtn}
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>
            <div className={styles.breadcrumbWrap}>
              <span className={styles.breadcrumb}>
                ATLAS / {meta.section} /
              </span>
              <h1 className={styles.pageTitle}>{meta.title}</h1>
            </div>
          </div>

          <div className={styles.topbarRight}>
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} aria-hidden="true" />
              <input
                type="search"
                className={styles.searchInput}
                placeholder="Search SKUs, shipments, suppliers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Global workspace search"
              />
            </div>

            {isDemoMode && (
              <span className={styles.demoBadge} title="Running with mock sample data">
                Demo Data
              </span>
            )}

            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className={styles.notifDot} aria-hidden="true" />
            </button>

            <div className={styles.userPill}>
              <span className={styles.avatar}>
                {user?.avatarInitials ?? 'AB'}
              </span>
              <div className={styles.userMeta}>
                <span className={styles.userName}>
                  {user?.fullName ?? 'Operator'}
                </span>
                <span className={styles.userRole}>
                  {user?.role.replace(/_/g, ' ') ?? 'manager'}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
