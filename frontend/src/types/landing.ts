export type AlertSeverity = 'success' | 'warning' | 'danger' | 'info';

export interface PreviewMetric {
  id: string;
  label: string;
  value: string;
  delta: string;
  deltaTone: 'positive' | 'neutral' | 'warning';
}

export interface PerformancePoint {
  period: string;
  fulfillment: number;
  inventoryHealth: number;
}

export interface OperationalAlert {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  severity: AlertSeverity;
}

export interface TrustProposition {
  id: string;
  title: string;
  description: string;
  icon: 'layers' | 'eye' | 'chart' | 'cpu';
}

export interface FeatureItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  icon: 'boxes' | 'truck' | 'shield' | 'trending';
  accent: 'blue' | 'success' | 'warning' | 'accent';
}

export interface SupplyChainStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  icon: 'factory' | 'clipboard' | 'warehouse' | 'package' | 'ship' | 'users';
}

export interface NavLinkItem {
  label: string;
  href: string;
}
