export type RoleKey =
  | "super_admin"
  | "operations_manager"
  | "dispatcher"
  | "route_supervisor"
  | "customer_support_agent"
  | "safety_officer"
  | "finance_manager"
  | "accountant"
  | "fare_admin"
  | "hr_admin"
  | "compliance_officer"
  | "fleet_manager"
  | "maintenance_manager"
  | "technician"
  | "charging_officer"
  | "depot_manager"
  | "system_operator"
  | "executive_viewer"
  | "accessibility_officer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  roles?: RoleKey[];
  permissions?: string[];
  department?: string;
  depotId?: string;
  routeIds?: string[];
  active: boolean;
  lastLoginAt?: string;
}

export interface Role {
  key: RoleKey;
  label: string;
  permissions: PermissionKey[];
  landingPath: string;
}

export type PermissionKey =
  // Admin
  | "admin.full_access"
  | "admin.users.view"
  | "admin.users.create"
  | "admin.users.update"
  | "admin.users.manage"
  | "admin.roles.manage"
  | "admin.roles.assign_limited"
  | "admin.settings.manage"
  | "admin.invitations.manage"
  | "admin.access_logs.view"
  | "admin.audit.view"
  // Operations
  | "operations.dashboard.view"
  | "operations.live_map.view"
  | "operations.dispatch.view"
  | "operations.dispatch.view_limited"
  | "operations.dispatch.manage"
  | "operations.trips.view"
  | "operations.trips.manage"
  | "operations.trips.update_status"
  | "operations.driver_assignment.manage"
  | "operations.crew_assignment.manage"
  | "operations.trips.view_limited"
  | "operations.routes.view"
  | "operations.routes.manage"
  | "operations.routes.assigned_manage"
  | "operations.stops.manage"
  | "operations.schedules.manage"
  | "operations.incidents.manage"
  | "operations.alerts.broadcast"
  // Fleet
  | "fleet.dashboard.view"
  | "fleet.buses.view"
  | "fleet.buses.manage"
  | "fleet.assignment.manage"
  | "fleet.documents.manage"
  | "fleet.availability.manage"
  | "fleet.availability.block"
  | "fleet.availability.release"
  | "fleet.reports.generate"
  | "fleet.safety.view"
  | "fleet.compliance.view"
  | "fleet.readiness.update"
  | "fleet.buses.update_maintenance_status"
  | "fleet.buses.view_assigned"
  | "depots.dashboard.view"
  | "depots.assigned_manage"
  // Charging
  | "charging.dashboard.view"
  | "charging.sessions.manage"
  | "charging.schedule.manage"
  | "charging.chargers.manage"
  | "charging.energy.view"
  | "charging.status.view"
  | "battery.health.view"
  | "battery.alerts.manage"
  | "fleet.availability.update_charging_status"
  // Maintenance
  | "maintenance.dashboard.view"
  | "maintenance.status.view"
  | "maintenance.work_orders.create"
  | "maintenance.work_orders.manage"
  | "maintenance.work_orders.view_assigned"
  | "maintenance.work_orders.update_assigned"
  | "maintenance.inspections.manage"
  | "maintenance.inspections.complete"
  | "maintenance.technicians.assign"
  | "maintenance.parts.manage"
  | "maintenance.parts.request"
  | "maintenance.photos.upload"
  // Finance
  | "finance.dashboard.view"
  | "finance.transactions.view"
  | "finance.transactions.comment"
  | "finance.reconciliation.view"
  | "finance.reconciliation.update"
  | "finance.reconciliation.manage"
  | "finance.refunds.approve"
  | "finance.reports.view"
  | "finance.reports.generate"
  | "finance.exports.create"
  | "finance.expenses.manage"
  | "finance.audit.view"
  | "finance.fares.view"
  | "finance.fares.create"
  | "finance.fares.update"
  | "finance.fares.submit_for_approval"
  | "finance.fares.simulate"
  | "finance.fares.history.view"
  | "fares.view"
  // Payments
  | "payments.transactions.view_limited"
  | "payments.settlements.view"
  // Passenger care
  | "passenger.support.view"
  | "passenger.support.manage"
  | "passenger.ticket.create"
  | "passenger.ticket.update"
  | "passenger.refund.request"
  | "passenger.feedback.view"
  | "passenger.accessibility.view"
  | "passenger.accessibility.manage"
  // Accessibility
  | "accessibility.dashboard.view"
  | "accessibility.requests.view"
  | "accessibility.requests.manage"
  | "accessibility.bus_status.view"
  | "accessibility.stop_status.manage"
  | "accessibility.complaints.manage"
  | "accessibility.reports.generate"
  | "accessibility.audit.view"
  // Staff
  | "staff.view"
  | "staff.manage"
  | "drivers.view"
  | "drivers.records.manage"
  | "drivers.conduct.view"
  | "drivers.conduct.update"
  | "crew.view"
  | "crew.records.manage"
  | "technicians.records.manage"
  | "staff.attendance.manage"
  | "staff.documents.manage"
  | "staff.certifications.manage"
  | "staff.compliance.view"
  // Safety
  | "safety.incidents.create"
  | "safety.incidents.view"
  | "safety.incidents.manage"
  | "safety.evidence.manage"
  | "safety.reports.generate"
  | "safety.audit.view"
  // Reports & executive
  | "reports.operations.view"
  | "reports.finance.view_summary"
  | "reports.fleet.view_summary"
  | "reports.safety.view_summary"
  | "reports.accessibility.view_summary"
  | "executive.dashboard.view"
  // Compliance
  | "compliance.dashboard.view"
  | "compliance.cases.manage"
  // Audit
  | "audit.logs.view"
  | "audit.exports.create";

export type TripStatus =
  | "Scheduled"
  | "Ready"
  | "Boarding"
  | "Departed"
  | "Active"
  | "Delayed"
  | "Completed"
  | "Cancelled";

export interface Route {
  id: string;
  code: string;
  name: string;
  origin: string;
  destination: string;
  stops: Stop[];
  operatingHours: string;
  fareFrom: number;
  fareMax?: number;
  active: boolean;
}

export interface Stop {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  accessible: boolean;
  demand: "Low" | "Medium" | "High";
  avgWaitTimeMin: number;
  activeAlerts: string[];
}

export interface Schedule {
  id: string;
  routeId: string;
  departures: string[];
  effectiveDate: string;
}

export interface Trip {
  id: string;
  code: string;
  routeId: string;
  scheduleId?: string;
  departureTime: string;
  status: TripStatus;
  busId?: string;
  driverId?: string;
  crewIds?: string[];
  passengerLoadEstimate?: number;
  delayMinutes?: number;
  accessibilityRequests?: number;
}

export interface Bus {
  id: string;
  number: string;
  registration: string;
  vin: string;
  manufacturer: string;
  model: string;
  year: number;
  seatingCapacity: number;
  standingCapacity: number;
  wheelchairCapacity: number;
  depotId?: string;
  routeId?: string;
  batteryLevel: number;
  batteryHealth: number;
  mileage: number;
  lastInspection: string;
  nextInspection: string;
  maintenanceStatus: "Available" | "Under Maintenance" | "Needs Inspection" | "Critical";
  insuranceStatus: "Valid" | "Expiring" | "Expired";
  accessibilityEquipmentStatus: "Ready" | "Needs Service" | "Offline";
  status: "Available" | "Unavailable" | "Charging" | "Active" | "Offline";
}

export interface Depot {
  id: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  capacity: number;
}

export interface DriverProfile {
  id: string;
  userId: string;
  name: string;
  licenseNumber: string;
  licenseExpiry: string;
  psvBadge: string;
  medicalClearance: string;
  suspended: boolean;
  checkedIn: boolean;
  shiftHoursToday: number;
  routeClearance: string[];
}

export interface CrewProfile {
  id: string;
  userId: string;
  name: string;
  role: "Conductor" | "Marshal" | "Attendant";
  checkedIn: boolean;
  shiftHoursToday: number;
}

export interface MaintenanceWorkOrder {
  id: string;
  busId: string;
  title: string;
  description: string;
  status: WorkOrderStatus;
  priority: "Low" | "Medium" | "High" | "Critical";
  assignedToId?: string;
  createdAt: string;
  completedAt?: string;
}

export type WorkOrderStatus =
  | "Reported"
  | "Triaged"
  | "Assigned"
  | "In Progress"
  | "Waiting for Parts"
  | "Completed"
  | "Verified"
  | "Returned to Service"
  | "Cancelled";

export interface ChargingStation {
  id: string;
  depotId: string;
  name: string;
  status: "Online" | "Offline" | "Busy" | "Faulted";
  powerKw: number;
}

export interface ChargingSession {
  id: string;
  busId: string;
  stationId: string;
  startTime: string;
  endTime?: string;
  energyKwh: number;
  status: "Charging" | "Completed" | "Failed" | "Scheduled";
}

export interface Incident {
  id: string;
  type: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  status: "Open" | "In Progress" | "Resolved" | "Escalated" | "Closed";
  description: string;
  routeId?: string;
  tripId?: string;
  busId?: string;
  createdAt: string;
  closedAt?: string;
}

export interface SupportTicket {
  id: string;
  category: string;
  subject: string;
  status: "Open" | "In Progress" | "Resolved" | "Escalated" | "Closed";
  priority: "Low" | "Medium" | "High" | "Urgent";
  passengerName?: string;
  routeId?: string;
  tripId?: string;
  createdAt: string;
}

export interface PassengerAssistanceRequest {
  id: string;
  category: string;
  tripId?: string;
  routeId?: string;
  passengerName: string;
  status: "Requested" | "Assigned" | "Confirmed" | "Completed" | "Missed";
  createdAt: string;
}

export interface PaymentTransaction {
  id: string;
  reference: string;
  amount: number;
  method: "MTN MoMo" | "Airtel Money" | "Card" | "Wallet";
  status: "Success" | "Failed" | "Pending" | "Refunded";
  routeId?: string;
  tripId?: string;
  createdAt: string;
}

export interface RefundRequest {
  id: string;
  transactionId: string;
  amount: number;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  requestedBy: string;
  approvedBy?: string;
  createdAt: string;
}

export interface FareRule {
  id: string;
  routeId: string;
  baseFare: number;
  maxFare?: number;
  effectiveFrom: string;
  status: "Draft" | "Active" | "Scheduled" | "Rolled Back";
}

export interface AuditLog {
  id: string;
  action: string;
  actor: string;
  entity: string;
  entityId: string;
  details: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "critical" | "success";
  read: boolean;
  createdAt: string;
}
