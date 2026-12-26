import type {
  FeatureItem,
  NavLinkItem,
  OperationalAlert,
  PerformancePoint,
  PreviewMetric,
  SupplyChainStage,
  TrustProposition,
} from '../types/landing';

export const LANDING_NAV_LINKS: NavLinkItem[] = [
  { label: 'Platform', href: '#platform' },
  { label: 'Solutions', href: '#features' },
  { label: 'About', href: '#about' },
];

export const PREVIEW_METRICS: PreviewMetric[] = [
  {
    id: 'total-inventory',
    label: 'Total Inventory',
    value: '$4.28M',
    delta: '+8.4% vs last mo',
    deltaTone: 'positive',
  },
  {
    id: 'active-shipments',
    label: 'Active Shipments',
    value: '142',
    delta: '12 arriving today',
    deltaTone: 'neutral',
  },
  {
    id: 'on-time-delivery',
    label: 'On-Time Delivery',
    value: '96.8%',
    delta: '+1.2% vs target',
    deltaTone: 'positive',
  },
];

export const PREVIEW_PERFORMANCE_DATA: PerformancePoint[] = [
  { period: 'Jan', fulfillment: 91.2, inventoryHealth: 84 },
  { period: 'Feb', fulfillment: 92.8, inventoryHealth: 86 },
  { period: 'Mar', fulfillment: 93.1, inventoryHealth: 88 },
  { period: 'Apr', fulfillment: 94.6, inventoryHealth: 90 },
  { period: 'May', fulfillment: 95.4, inventoryHealth: 91 },
  { period: 'Jun', fulfillment: 96.8, inventoryHealth: 94 },
];

export const PREVIEW_ALERTS: OperationalAlert[] = [
  {
    id: 'alert-1',
    title: 'Low stock threshold reached',
    detail: 'SKU-4092 · Industrial Valve · Warehouse B',
    timestamp: '12m ago',
    severity: 'warning',
  },
  {
    id: 'alert-2',
    title: 'Shipment SHP-8841 cleared customs',
    detail: 'Rotterdam Port → Lyon Distribution Hub',
    timestamp: '48m ago',
    severity: 'success',
  },
  {
    id: 'alert-3',
    title: 'Lead time variance detected',
    detail: 'Nordic Components AB (+2.4 days avg)',
    timestamp: '2h ago',
    severity: 'danger',
  },
];

export const TRUST_PROPOSITIONS: TrustProposition[] = [
  {
    id: 'one-platform',
    title: 'One platform',
    description: 'ERP, inventory, logistics, and suppliers unified in one workspace.',
    icon: 'layers',
  },
  {
    id: 'realtime-visibility',
    title: 'Real-time visibility',
    description: 'Track stock levels, purchase orders, and inbound shipments continuously.',
    icon: 'eye',
  },
  {
    id: 'data-driven',
    title: 'Data-driven decisions',
    description: 'Replace fragmented spreadsheets with structured operational intelligence.',
    icon: 'chart',
  },
  {
    id: 'intelligent-ops',
    title: 'Intelligent operations',
    description: 'Built to forecast demand, flag supply risks, and optimize reorders.',
    icon: 'cpu',
  },
];

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: 'inventory-intelligence',
    tag: 'Inventory',
    title: 'Inventory Intelligence',
    description:
      'Monitor stock levels, detect shortages, calculate reorder requirements, and improve inventory availability across every warehouse.',
    highlights: [
      'Multi-warehouse stock visibility',
      'Automated shortage & reorder alerts',
      'SKU-level movement history',
    ],
    icon: 'boxes',
    accent: 'blue',
  },
  {
    id: 'logistics-management',
    tag: 'Logistics',
    title: 'Logistics Management',
    description:
      'Track purchase orders, shipments, delivery progress, and estimated arrival times from dispatch to final receiving dock.',
    highlights: [
      'End-to-end shipment timelines',
      'Delay & exception monitoring',
      'Carrier performance tracking',
    ],
    icon: 'truck',
    accent: 'accent',
  },
  {
    id: 'supplier-intelligence',
    tag: 'Suppliers',
    title: 'Supplier Intelligence',
    description:
      'Evaluate supplier reliability, lead times, delivery performance, and supply-chain risk before disruptions impact customers.',
    highlights: [
      'On-time delivery scorecards',
      'Lead time variance detection',
      'Risk status classification',
    ],
    icon: 'shield',
    accent: 'success',
  },
  {
    id: 'predictive-analytics',
    tag: 'Intelligence',
    title: 'Predictive Analytics',
    description:
      'Forecast demand, predict stockouts, analyze performance, and support operational decisions with transparent modeling.',
    highlights: [
      'Demand forecast scenarios',
      'Projected stockout risk dates',
      'Recommended procurement actions',
    ],
    icon: 'trending',
    accent: 'warning',
  },
];

export const SUPPLY_CHAIN_STAGES: SupplyChainStage[] = [
  {
    id: 'suppliers',
    step: '01',
    title: 'Suppliers',
    subtitle: 'Reliability, lead times & risk profiles',
    icon: 'factory',
  },
  {
    id: 'procurement',
    step: '02',
    title: 'Procurement',
    subtitle: 'Purchase orders & cost control',
    icon: 'clipboard',
  },
  {
    id: 'warehouses',
    step: '03',
    title: 'Warehouses',
    subtitle: 'Receiving, capacity & allocation',
    icon: 'warehouse',
  },
  {
    id: 'inventory',
    step: '04',
    title: 'Inventory',
    subtitle: 'Stock levels & reorder intelligence',
    icon: 'package',
  },
  {
    id: 'logistics',
    step: '05',
    title: 'Logistics',
    subtitle: 'Shipments, carriers & ETAs',
    icon: 'ship',
  },
  {
    id: 'customers',
    step: '06',
    title: 'Customers',
    subtitle: 'On-time fulfillment & SLA trust',
    icon: 'users',
  },
];
