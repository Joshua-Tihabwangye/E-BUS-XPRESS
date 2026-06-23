import type { PermissionKey } from "@/types/domain";
import {
  LayoutDashboard,
  Map,
  Route,
  CalendarClock,
  Bus,
  CircleAlert,
  Gauge,
  Zap,
  Wrench,
  Warehouse,
  Users,
  Banknote,
  Ticket,
  Accessibility,
  BarChart3,
  Settings,
  FileText,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  permission?: PermissionKey;
  children?: NavItem[];
}

export const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", path: "/dashboard/global", icon: LayoutDashboard, permission: "operations.dashboard.view" },
      { label: "Live Map", path: "/operations/live-map", icon: Map, permission: "operations.live_map.view" },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Operations Center", path: "/operations", icon: Gauge, permission: "operations.dashboard.view" },
      { label: "Dispatch Board", path: "/dispatch", icon: Bus, permission: "operations.dispatch.view" },
      { label: "Routes & Stops", path: "/operations/routes", icon: Route, permission: "operations.routes.view" },
      { label: "Schedules", path: "/operations/schedules", icon: CalendarClock, permission: "operations.schedules.manage" },
      { label: "Trips", path: "/operations/trips", icon: Bus, permission: "operations.trips.view" },
      { label: "Incidents", path: "/operations/incidents", icon: CircleAlert, permission: "safety.incidents.view" },
    ],
  },
  {
    label: "Fleet",
    items: [
      { label: "Fleet Dashboard", path: "/fleet", icon: Gauge, permission: "fleet.dashboard.view" },
      { label: "Buses", path: "/fleet/buses", icon: Bus, permission: "fleet.buses.view" },
      { label: "Charging & Energy", path: "/fleet/charging", icon: Zap, permission: "charging.dashboard.view" },
      { label: "Maintenance", path: "/maintenance", icon: Wrench, permission: "maintenance.dashboard.view" },
      { label: "Work Orders", path: "/maintenance/work-orders", icon: FileText, permission: "maintenance.work_orders.view_assigned" },
      { label: "Depots", path: "/fleet/depots", icon: Warehouse, permission: "depots.dashboard.view" },
    ],
  },
  {
    label: "People",
    items: [
      { label: "Staff", path: "/people", icon: Users, permission: "staff.view" },
      { label: "Drivers", path: "/people/drivers", icon: Users, permission: "drivers.view" },
      { label: "Crew", path: "/people/crew", icon: Users, permission: "crew.view" },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Revenue Dashboard", path: "/finance", icon: Banknote, permission: "finance.dashboard.view" },
      { label: "Transactions", path: "/finance/transactions", icon: Banknote, permission: "finance.transactions.view" },
      { label: "Refunds", path: "/finance/refunds", icon: Banknote, permission: "finance.refunds.approve" },
      { label: "Fare Management", path: "/finance/fares", icon: Ticket, permission: "finance.fares.view" },
    ],
  },
  {
    label: "Passenger Care",
    items: [
      { label: "Support Tickets", path: "/passenger-care", icon: Ticket, permission: "passenger.support.view" },
      { label: "Accessibility Requests", path: "/accessibility/requests", icon: Accessibility, permission: "accessibility.requests.view" },
    ],
  },
  {
    label: "Analytics",
    items: [
      { label: "Reports", path: "/reports", icon: BarChart3, permission: "reports.operations.view" },
      { label: "Audit Logs", path: "/audit", icon: FileText, permission: "audit.logs.view" },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Users", path: "/system-admin/users", icon: Users, permission: "admin.users.view" },
      { label: "Roles & Permissions", path: "/system-admin/roles", icon: Settings, permission: "admin.roles.manage" },
      { label: "Settings", path: "/system-admin/settings", icon: Settings, permission: "admin.settings.manage" },
    ],
  },
];
