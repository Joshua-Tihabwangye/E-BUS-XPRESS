import { createBrowserRouter, Navigate, Outlet, useRouteError } from "react-router-dom";
import { AppLayout } from "@/app/layouts/app-layout";
import { AuthGuard, PublicGuard } from "@/app/guards/auth-guard";
import { PermissionGuard } from "@/app/guards/permission-guard";
import { LoginPage } from "@/features/dashboard/pages/login-page";
import { UnauthorizedPage } from "@/features/dashboard/pages/unauthorized-page";
import { GlobalDashboardPage } from "@/features/dashboard/pages/global-dashboard-page";
import { OperationsDashboardPage } from "@/features/operations/pages/operations-dashboard-page";
import { DispatchBoardPage } from "@/features/operations/pages/dispatch-board-page";
import { RoutesPage } from "@/features/operations/pages/routes-page";
import { TripsPage } from "@/features/operations/pages/trips-page";
import { IncidentsPage } from "@/features/operations/pages/incidents-page";
import { LiveMapPage } from "@/features/operations/pages/live-map-page";
import { FleetDashboardPage } from "@/features/fleet/pages/fleet-dashboard-page";
import { BusesPage } from "@/features/fleet/pages/buses-page";
import { ChargingPage } from "@/features/fleet/pages/charging-page";
import { DepotsPage } from "@/features/fleet/pages/depots-page";
import { MaintenanceDashboardPage } from "@/features/maintenance/pages/maintenance-dashboard-page";
import { WorkOrdersPage } from "@/features/maintenance/pages/work-orders-page";
import { PeoplePage } from "@/features/people/pages/people-page";
import { FinanceDashboardPage } from "@/features/finance/pages/finance-dashboard-page";
import { TransactionsPage } from "@/features/finance/pages/transactions-page";
import { RefundsPage } from "@/features/finance/pages/refunds-page";
import { FaresPage } from "@/features/finance/pages/fares-page";
import { PassengerCarePage } from "@/features/passenger-care/pages/passenger-care-page";
import { AccessibilityDashboardPage } from "@/features/accessibility/pages/accessibility-dashboard-page";
import { AccessibilityRequestsPage } from "@/features/accessibility/pages/accessibility-requests-page";
import { ReportsPage } from "@/features/reports/pages/reports-page";
import { AuditPage } from "@/features/audit/pages/audit-page";
import { SystemUsersPage } from "@/features/system-admin/pages/system-users-page";
import { ExecutiveDashboardPage } from "@/features/dashboard/pages/executive-dashboard-page";
import { LandingRedirect } from "@/app/router/landing-redirect";

function ProtectedLayout() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

function RouteWrapper({ permission, element }: { permission?: string; element: React.ReactNode }) {
  if (!permission) return <>{element}</>;
  return <PermissionGuard permission={permission as never}>{element}</PermissionGuard>;
}

function ErrorBoundary() {
  const error = useRouteError();
  console.error(error);
  return (
    <div className="flex h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Something went wrong</h1>
      <p className="mt-2 text-slate-600">We encountered an unexpected error.</p>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    element: <PublicGuard />,
    errorElement: <ErrorBoundary />,
    children: [
      { path: "/login", element: <LoginPage /> },
    ],
  },
  {
    element: <AuthGuard />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          { path: "/", element: <LandingRedirect /> },
          { path: "/dashboard/global", element: <RouteWrapper permission="operations.dashboard.view" element={<GlobalDashboardPage />} /> },
          { path: "/dashboard/executive", element: <RouteWrapper permission="executive.dashboard.view" element={<ExecutiveDashboardPage />} /> },
          { path: "/operations", element: <RouteWrapper permission="operations.dashboard.view" element={<OperationsDashboardPage />} /> },
          { path: "/dispatch", element: <RouteWrapper permission="operations.dispatch.view" element={<DispatchBoardPage />} /> },
          { path: "/operations/routes", element: <RouteWrapper permission="operations.routes.view" element={<RoutesPage />} /> },
          { path: "/operations/trips", element: <RouteWrapper permission="operations.trips.view" element={<TripsPage />} /> },
          { path: "/operations/incidents", element: <RouteWrapper permission="safety.incidents.view" element={<IncidentsPage />} /> },
          { path: "/operations/live-map", element: <RouteWrapper permission="operations.live_map.view" element={<LiveMapPage />} /> },
          { path: "/fleet", element: <RouteWrapper permission="fleet.dashboard.view" element={<FleetDashboardPage />} /> },
          { path: "/fleet/buses", element: <RouteWrapper permission="fleet.buses.view" element={<BusesPage />} /> },
          { path: "/fleet/charging", element: <RouteWrapper permission="charging.dashboard.view" element={<ChargingPage />} /> },
          { path: "/fleet/depots", element: <RouteWrapper permission="depots.dashboard.view" element={<DepotsPage />} /> },
          { path: "/maintenance", element: <RouteWrapper permission="maintenance.dashboard.view" element={<MaintenanceDashboardPage />} /> },
          { path: "/maintenance/work-orders", element: <RouteWrapper permission="maintenance.work_orders.view_assigned" element={<WorkOrdersPage />} /> },
          { path: "/people", element: <RouteWrapper permission="staff.view" element={<PeoplePage />} /> },
          { path: "/finance", element: <RouteWrapper permission="finance.dashboard.view" element={<FinanceDashboardPage />} /> },
          { path: "/finance/transactions", element: <RouteWrapper permission="finance.transactions.view" element={<TransactionsPage />} /> },
          { path: "/finance/refunds", element: <RouteWrapper permission="finance.refunds.approve" element={<RefundsPage />} /> },
          { path: "/finance/fares", element: <RouteWrapper permission="finance.fares.view" element={<FaresPage />} /> },
          { path: "/passenger-care", element: <RouteWrapper permission="passenger.support.view" element={<PassengerCarePage />} /> },
          { path: "/accessibility", element: <RouteWrapper permission="accessibility.dashboard.view" element={<AccessibilityDashboardPage />} /> },
          { path: "/accessibility/requests", element: <RouteWrapper permission="accessibility.requests.view" element={<AccessibilityRequestsPage />} /> },
          { path: "/reports", element: <RouteWrapper permission="reports.operations.view" element={<ReportsPage />} /> },
          { path: "/audit", element: <RouteWrapper permission="audit.logs.view" element={<AuditPage />} /> },
          { path: "/system-admin/users", element: <RouteWrapper permission="admin.users.view" element={<SystemUsersPage />} /> },
          { path: "/unauthorized", element: <UnauthorizedPage /> },
          { path: "*", element: <Navigate to="/unauthorized" replace /> },
        ],
      },
    ],
  },
]);
