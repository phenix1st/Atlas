export interface DashboardKpi {
  id: string;
  label: string;
  value: string;
  trend: string;
  tone: 'positive' | 'warning' | 'danger' | 'neutral';
}

export interface InventoryPerfPoint {
  month: string;
  stockValue: number;
  turnover: number;
}

export interface ShipmentStatusSlice {
  name: string;
  value: number;
  color: string;
}

export interface DashboardAlert {
  id: string;
  title: string;
  meta: string;
  severity: 'danger' | 'warning' | 'success';
  time: string;
}

export interface UpcomingDelivery {
  id: string;
  reference: string;
  origin: string;
  destination: string;
  carrier: string;
  eta: string;
  status: 'On Time' | 'Delayed' | 'Arriving';
}

export const DASHBOARD_KPIS: DashboardKpi[] = [
  {
    id: 'inv-value',
    label: 'Total Inventory Value',
    value: '$4,284,500',
    trend: '+8.4% vs last month',
    tone: 'positive',
  },
  {
    id: 'total-products',
    label: 'Total Products (SKUs)',
    value: '2,846',
    trend: '+124 added this quarter',
    tone: 'neutral',
  },
  {
    id: 'active-shipments',
    label: 'Active Shipments',
    value: '142',
    trend: '12 arriving today',
    tone: 'positive',
  },
  {
    id: 'pending-pos',
    label: 'Pending Purchase Orders',
    value: '38',
    trend: '$612K committed spend',
    tone: 'neutral',
  },
  {
    id: 'low-stock',
    label: 'Low-Stock Products',
    value: '27',
    trend: '6 critical thresholds',
    tone: 'warning',
  },
  {
    id: 'supplier-reliability',
    label: 'Supplier Reliability',
    value: '94.2%',
    trend: '-0.8% vs target',
    tone: 'danger',
  },
];

export const INVENTORY_PERFORMANCE: InventoryPerfPoint[] = [
  { month: 'Jan', stockValue: 3.65, turnover: 4.1 },
  { month: 'Feb', stockValue: 3.78, turnover: 4.3 },
  { month: 'Mar', stockValue: 3.92, turnover: 4.4 },
  { month: 'Apr', stockValue: 4.05, turnover: 4.6 },
  { month: 'May', stockValue: 4.12, turnover: 4.7 },
  { month: 'Jun', stockValue: 4.28, turnover: 4.9 },
];

export const SHIPMENT_STATUS_DATA: ShipmentStatusSlice[] = [
  { name: 'In Transit', value: 84, color: '#3788F5' },
  { name: 'Cleared Customs', value: 26, color: '#52D6A0' },
  { name: 'Delayed', value: 14, color: '#F16C75' },
  { name: 'Dispatched', value: 18, color: '#FFC66D' },
];

export const CRITICAL_ALERTS: DashboardAlert[] = [
  {
    id: 'a-1',
    title: 'Critical stock: Industrial Valve (SKU-4092)',
    meta: 'Warehouse B · 18 units remaining (reorder point: 60)',
    severity: 'danger',
    time: '12m ago',
  },
  {
    id: 'a-2',
    title: 'Carrier delay: SHP-8812 (Maersk Line)',
    meta: 'Rotterdam → Casablanca · ETA shifted +26h',
    severity: 'warning',
    time: '45m ago',
  },
  {
    id: 'a-3',
    title: 'Purchase order PO-2041 received in full',
    meta: 'Warehouse A · 420 units verified into stock',
    severity: 'success',
    time: '2h ago',
  },
  {
    id: 'a-4',
    title: 'Supplier lead time variance detected',
    meta: 'Nordic Components AB · +2.4 days avg over 30d',
    severity: 'warning',
    time: '4h ago',
  },
];

export const UPCOMING_DELIVERIES: UpcomingDelivery[] = [
  {
    id: 'd-1',
    reference: 'SHP-8841',
    origin: 'Rotterdam Port',
    destination: 'Lyon Hub',
    carrier: 'DHL Freight',
    eta: 'Today, 16:30',
    status: 'Arriving',
  },
  {
    id: 'd-2',
    reference: 'SHP-8837',
    origin: 'Shenzhen',
    destination: 'Warehouse A',
    carrier: 'CMA CGM',
    eta: 'Dec 28, 09:00',
    status: 'On Time',
  },
  {
    id: 'd-3',
    reference: 'SHP-8812',
    origin: 'Hamburg',
    destination: 'Warehouse B',
    carrier: 'Maersk Line',
    eta: 'Dec 29, 14:15',
    status: 'Delayed',
  },
  {
    id: 'd-4',
    reference: 'SHP-8854',
    origin: 'Milan',
    destination: 'Madrid Hub',
    carrier: 'DB Schenker',
    eta: 'Dec 30, 11:00',
    status: 'On Time',
  },
];
