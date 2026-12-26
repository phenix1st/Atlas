import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { AppLayout } from './components/layout/AppLayout';
import { ModulePlaceholder } from './components/common/ModulePlaceholder';
import { LandingPage } from './pages/landing/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';

function PrivateShell({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <AppLayout>{children}</AppLayout>
    </ProtectedRoute>
  );
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

          {/* Private ERP application routes */}
          <Route
            path="/dashboard"
            element={
              <PrivateShell>
                <DashboardPage />
              </PrivateShell>
            }
          />
          <Route
            path="/overview"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Operational Overview"
                  description="Executive summary and cross-warehouse performance indicators."
                  stageLabel="Ready for Stage 5+"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/inventory"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Inventory Management"
                  description="Search, filter, and manage SKU stock levels, reorder points, and warehouse movements."
                  stageLabel="Stage 5"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/logistics"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Logistics Management"
                  description="Track active shipments, carriers, ETAs, delays, and delivery timelines."
                  stageLabel="Stage 6"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/purchase-orders"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Purchase Orders"
                  description="Manage procurement workflows, supplier orders, and receiving status."
                  stageLabel="Upcoming Module"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/warehouses"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Warehouses"
                  description="Monitor multi-warehouse capacity, locations, and stock allocation."
                  stageLabel="Upcoming Module"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/suppliers"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Supplier Management"
                  description="Evaluate supplier reliability, lead times, delivery scorecards, and risk status."
                  stageLabel="Stage 7"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/analytics"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Business Analytics"
                  description="Interactive Recharts dashboards for turnover, fulfillment, and procurement costs."
                  stageLabel="Stage 8"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/forecasting"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Demand Forecasting"
                  description="Historical demand trends, projected demand, confidence bands, and stockout risk dates."
                  stageLabel="Stage 9"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/decision-engine"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Decision Engine"
                  description="Recommended procurement actions, alternative suppliers, and disruption impact analysis."
                  stageLabel="Stage 9"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/settings"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="Workspace Settings"
                  description="Configure organization details, roles, API endpoints, and notification preferences."
                  stageLabel="Stage 10"
                />
              </PrivateShell>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateShell>
                <ModulePlaceholder
                  title="User Profile"
                  description="Manage your account details, security preferences, and session settings."
                  stageLabel="Stage 10"
                />
              </PrivateShell>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
