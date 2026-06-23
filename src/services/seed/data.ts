import type {
  Bus,
  ChargingSession,
  ChargingStation,
  CrewProfile,
  Depot,
  DriverProfile,
  FareRule,
  Incident,
  MaintenanceWorkOrder,
  PassengerAssistanceRequest,
  PaymentTransaction,
  RefundRequest,
  Route,
  Schedule,
  SupportTicket,
  Trip,
} from "@/types/domain";

export const DEPOTS: Depot[] = [
  { id: "d1", name: "Kampala Central Depot", location: "City Square", latitude: 0.3136, longitude: 32.5811, capacity: 24 },
  { id: "d2", name: "Jinja Depot", location: "Jinja Taxi Park", latitude: 0.4244, longitude: 33.2042, capacity: 16 },
  { id: "d3", name: "Iganga Depot", location: "Iganga Bus Park", latitude: 0.6094, longitude: 33.4685, capacity: 10 },
];

export const ROUTES: Route[] = [
  {
    id: "r1",
    code: "GKMA-01",
    name: "City Square → Nakawa → Ntinda → Bukoto → Kamwokya → Wandegeya",
    origin: "City Square",
    destination: "Wandegeya",
    operatingHours: "05:30 - 22:00",
    fareFrom: 80000,
    active: true,
    stops: [
      { id: "s1", name: "City Square", latitude: 0.3136, longitude: 32.5811, accessible: true, demand: "High", avgWaitTimeMin: 4, activeAlerts: [] },
      { id: "s2", name: "Nakawa", latitude: 0.3228, longitude: 32.6067, accessible: true, demand: "High", avgWaitTimeMin: 5, activeAlerts: [] },
      { id: "s3", name: "Ntinda", latitude: 0.3522, longitude: 32.6125, accessible: false, demand: "Medium", avgWaitTimeMin: 6, activeAlerts: ["Pothole near stage"] },
      { id: "s4", name: "Bukoto", latitude: 0.3486, longitude: 32.5964, accessible: true, demand: "Medium", avgWaitTimeMin: 5, activeAlerts: [] },
      { id: "s5", name: "Kamwokya", latitude: 0.3396, longitude: 32.5853, accessible: true, demand: "High", avgWaitTimeMin: 4, activeAlerts: [] },
      { id: "s6", name: "Wandegeya", latitude: 0.3317, longitude: 32.5686, accessible: true, demand: "High", avgWaitTimeMin: 5, activeAlerts: [] },
    ],
  },
  {
    id: "r2",
    code: "JIN-IGA",
    name: "Jinja Clive Road/Taxi Park ↔ Iganga Bus Park",
    origin: "Jinja",
    destination: "Iganga",
    operatingHours: "06:30 - 20:00",
    fareFrom: 150000,
    fareMax: 300000,
    active: true,
    stops: [
      { id: "s7", name: "Jinja Clive Road", latitude: 0.4244, longitude: 33.2042, accessible: true, demand: "High", avgWaitTimeMin: 6, activeAlerts: [] },
      { id: "s8", name: "Jinja Taxi Park", latitude: 0.4251, longitude: 33.2081, accessible: false, demand: "Medium", avgWaitTimeMin: 7, activeAlerts: [] },
      { id: "s9", name: "Buwenge", latitude: 0.5133, longitude: 33.2833, accessible: true, demand: "Low", avgWaitTimeMin: 8, activeAlerts: [] },
      { id: "s10", name: "Iganga Bus Park", latitude: 0.6094, longitude: 33.4685, accessible: true, demand: "High", avgWaitTimeMin: 5, activeAlerts: [] },
    ],
  },
  {
    id: "r3",
    code: "JIN-BUW",
    name: "Jinja–Buwenge Corridor",
    origin: "Jinja",
    destination: "Buwenge",
    operatingHours: "06:30 - 21:00",
    fareFrom: 120000,
    active: true,
    stops: [
      { id: "s11", name: "Jinja Taxi Park", latitude: 0.4251, longitude: 33.2081, accessible: true, demand: "Medium", avgWaitTimeMin: 7, activeAlerts: [] },
      { id: "s12", name: "Buwenge Stage", latitude: 0.5133, longitude: 33.2833, accessible: true, demand: "Medium", avgWaitTimeMin: 8, activeAlerts: [] },
    ],
  },
];

export const SCHEDULES: Schedule[] = [
  {
    id: "sch1",
    routeId: "r2",
    departures: ["06:30", "08:30", "10:30", "13:30", "15:30", "17:30", "18:30"],
    effectiveDate: "2026-06-01",
  },
  {
    id: "sch2",
    routeId: "r2",
    departures: ["08:00", "10:00", "12:00", "14:45", "17:00", "19:00", "20:00"],
    effectiveDate: "2026-06-01",
  },
  {
    id: "sch3",
    routeId: "r3",
    departures: ["06:30", "09:00", "12:00", "15:00", "18:00", "21:00"],
    effectiveDate: "2026-06-01",
  },
];

export const BUSES: Bus[] = [
  { id: "b1", number: "EBX-001", registration: "UAX 001X", vin: "VIN001", manufacturer: "BYD", model: "K8", year: 2023, seatingCapacity: 35, standingCapacity: 20, wheelchairCapacity: 2, depotId: "d1", batteryLevel: 82, batteryHealth: 96, mileage: 45200, lastInspection: "2026-05-15", nextInspection: "2026-08-15", maintenanceStatus: "Available", insuranceStatus: "Valid", accessibilityEquipmentStatus: "Ready", status: "Available" },
  { id: "b2", number: "EBX-002", registration: "UAX 002X", vin: "VIN002", manufacturer: "BYD", model: "K8", year: 2023, seatingCapacity: 35, standingCapacity: 20, wheelchairCapacity: 1, depotId: "d1", batteryLevel: 45, batteryHealth: 92, mileage: 38900, lastInspection: "2026-05-20", nextInspection: "2026-08-20", maintenanceStatus: "Available", insuranceStatus: "Valid", accessibilityEquipmentStatus: "Ready", status: "Charging" },
  { id: "b3", number: "EBX-003", registration: "UAX 003X", vin: "VIN003", manufacturer: "Yutong", model: "E12", year: 2022, seatingCapacity: 40, standingCapacity: 25, wheelchairCapacity: 2, depotId: "d2", batteryLevel: 91, batteryHealth: 89, mileage: 67800, lastInspection: "2026-04-10", nextInspection: "2026-07-10", maintenanceStatus: "Needs Inspection", insuranceStatus: "Expiring", accessibilityEquipmentStatus: "Needs Service", status: "Available" },
  { id: "b4", number: "EBX-004", registration: "UAX 004X", vin: "VIN004", manufacturer: "Yutong", model: "E12", year: 2022, seatingCapacity: 40, standingCapacity: 25, wheelchairCapacity: 0, depotId: "d2", batteryLevel: 30, batteryHealth: 85, mileage: 72100, lastInspection: "2026-06-01", nextInspection: "2026-09-01", maintenanceStatus: "Under Maintenance", insuranceStatus: "Valid", accessibilityEquipmentStatus: "Offline", status: "Unavailable" },
  { id: "b5", number: "EBX-005", registration: "UAX 005X", vin: "VIN005", manufacturer: "BYD", model: "K8", year: 2024, seatingCapacity: 35, standingCapacity: 20, wheelchairCapacity: 2, depotId: "d1", batteryLevel: 78, batteryHealth: 98, mileage: 12300, lastInspection: "2026-06-10", nextInspection: "2026-09-10", maintenanceStatus: "Available", insuranceStatus: "Valid", accessibilityEquipmentStatus: "Ready", status: "Active" },
];

export const DRIVERS: DriverProfile[] = [
  { id: "drv1", userId: "u20", name: "Patrick Ojara", licenseNumber: "LIC-1001", licenseExpiry: "2027-03-01", psvBadge: "PSV-1001", medicalClearance: "2026-12-01", suspended: false, checkedIn: true, shiftHoursToday: 4.5, routeClearance: ["r1"] },
  { id: "drv2", userId: "u21", name: "Sarah Nakato", licenseNumber: "LIC-1002", licenseExpiry: "2026-09-15", psvBadge: "PSV-1002", medicalClearance: "2026-11-15", suspended: false, checkedIn: true, shiftHoursToday: 6.0, routeClearance: ["r2", "r3"] },
  { id: "drv3", userId: "u22", name: "James Ouma", licenseNumber: "LIC-1003", licenseExpiry: "2026-07-10", psvBadge: "PSV-1003", medicalClearance: "2026-10-10", suspended: false, checkedIn: false, shiftHoursToday: 0, routeClearance: ["r1"] },
  { id: "drv4", userId: "u23", name: "Grace Akullu", licenseNumber: "LIC-1004", licenseExpiry: "2027-01-20", psvBadge: "PSV-1004", medicalClearance: "2026-12-20", suspended: false, checkedIn: true, shiftHoursToday: 2.5, routeClearance: ["r2"] },
];

export const CREW: CrewProfile[] = [
  { id: "c1", userId: "u30", name: "Peter Odoch", role: "Conductor", checkedIn: true, shiftHoursToday: 4.0 },
  { id: "c2", userId: "u31", name: "Mary Acan", role: "Conductor", checkedIn: true, shiftHoursToday: 5.5 },
  { id: "c3", userId: "u32", name: "John Kidega", role: "Marshal", checkedIn: false, shiftHoursToday: 0 },
  { id: "c4", userId: "u33", name: "Betty Oyella", role: "Attendant", checkedIn: true, shiftHoursToday: 3.0 },
];

export const TRIPS: Trip[] = [
  { id: "t1", code: "TRP-1001", routeId: "r1", departureTime: "08:00", status: "Completed", busId: "b1", driverId: "drv1", crewIds: ["c1"], passengerLoadEstimate: 42, delayMinutes: 0, accessibilityRequests: 1 },
  { id: "t2", code: "TRP-1002", routeId: "r1", departureTime: "09:00", status: "Active", busId: "b5", driverId: "drv1", crewIds: ["c2"], passengerLoadEstimate: 38, delayMinutes: 5, accessibilityRequests: 0 },
  { id: "t3", code: "TRP-1003", routeId: "r2", departureTime: "08:30", status: "Departed", busId: "b2", driverId: "drv2", crewIds: ["c4"], passengerLoadEstimate: 51, delayMinutes: 0, accessibilityRequests: 2 },
  { id: "t4", code: "TRP-1004", routeId: "r2", departureTime: "10:30", status: "Scheduled", passengerLoadEstimate: 0, delayMinutes: 0, accessibilityRequests: 0 },
  { id: "t5", code: "TRP-1005", routeId: "r3", departureTime: "09:00", status: "Delayed", busId: "b3", driverId: "drv4", crewIds: ["c1"], passengerLoadEstimate: 28, delayMinutes: 15, accessibilityRequests: 0 },
];

export const WORK_ORDERS: MaintenanceWorkOrder[] = [
  { id: "wo1", busId: "b4", title: "Replace brake pads", description: "Brake pads worn below limit on rear axle", status: "In Progress", priority: "High", assignedToId: "u13", createdAt: "2026-06-20T09:00:00Z" },
  { id: "wo2", busId: "b3", title: "Wheelchair lift service", description: "Lift operating slowly, needs lubrication and inspection", status: "Reported", priority: "Medium", createdAt: "2026-06-22T11:00:00Z" },
  { id: "wo3", busId: "b2", title: "Routine charging port check", description: "Visual inspection of charging port and cable", status: "Completed", priority: "Low", assignedToId: "u13", createdAt: "2026-06-21T14:00:00Z", completedAt: "2026-06-21T16:00:00Z" },
];

export const CHARGING_STATIONS: ChargingStation[] = [
  { id: "cs1", depotId: "d1", name: "KLA-CS-01", status: "Busy", powerKw: 120 },
  { id: "cs2", depotId: "d1", name: "KLA-CS-02", status: "Online", powerKw: 120 },
  { id: "cs3", depotId: "d2", name: "JIN-CS-01", status: "Offline", powerKw: 90 },
  { id: "cs4", depotId: "d2", name: "JIN-CS-02", status: "Online", powerKw: 90 },
];

export const CHARGING_SESSIONS: ChargingSession[] = [
  { id: "ch1", busId: "b2", stationId: "cs1", startTime: "2026-06-23T05:00:00Z", energyKwh: 120, status: "Charging" },
  { id: "ch2", busId: "b1", stationId: "cs2", startTime: "2026-06-23T06:00:00Z", endTime: "2026-06-23T07:30:00Z", energyKwh: 95, status: "Completed" },
];

export const INCIDENTS: Incident[] = [
  { id: "i1", type: "Route hazard", severity: "Medium", status: "Open", description: "Fallen tree branch blocking bus stage at Nakawa", routeId: "r1", createdAt: "2026-06-23T07:15:00Z" },
  { id: "i2", type: "Passenger injury", severity: "High", status: "In Progress", description: "Elderly passenger fell while boarding", tripId: "t1", busId: "b1", createdAt: "2026-06-23T08:20:00Z" },
  { id: "i3", type: "Bus breakdown", severity: "Critical", status: "Escalated", description: "EBX-004 battery thermal warning during charging", busId: "b4", createdAt: "2026-06-22T22:00:00Z" },
];

export const SUPPORT_TICKETS: SupportTicket[] = [
  { id: "st1", category: "Refund request", subject: "Missed bus due to delay", status: "Open", priority: "Medium", passengerName: "Robert Okot", routeId: "r1", tripId: "t2", createdAt: "2026-06-23T09:30:00Z" },
  { id: "st2", category: "Accessibility assistance", subject: "Wheelchair boarding at City Square", status: "In Progress", priority: "High", passengerName: "Joyce Amoding", routeId: "r1", createdAt: "2026-06-23T07:00:00Z" },
  { id: "st3", category: "Payment issue", subject: "Double charged for Jinja-Iganga trip", status: "Resolved", priority: "High", passengerName: "Charles Okello", routeId: "r2", createdAt: "2026-06-22T16:00:00Z" },
];

export const ASSISTANCE_REQUESTS: PassengerAssistanceRequest[] = [
  { id: "a1", category: "Wheelchair boarding", tripId: "t1", routeId: "r1", passengerName: "Joyce Amoding", status: "Completed", createdAt: "2026-06-23T07:00:00Z" },
  { id: "a2", category: "Elderly boarding support", tripId: "t3", routeId: "r2", passengerName: "Michael Ojambo", status: "Confirmed", createdAt: "2026-06-23T08:00:00Z" },
  { id: "a3", category: "Visual impairment support", routeId: "r1", passengerName: "Grace Auma", status: "Requested", createdAt: "2026-06-23T09:45:00Z" },
];

export const TRANSACTIONS: PaymentTransaction[] = [
  { id: "tx1", reference: "TXN-000001", amount: 80000, method: "MTN MoMo", status: "Success", routeId: "r1", tripId: "t1", createdAt: "2026-06-23T07:30:00Z" },
  { id: "tx2", reference: "TXN-000002", amount: 300000, method: "Airtel Money", status: "Success", routeId: "r2", tripId: "t3", createdAt: "2026-06-23T08:35:00Z" },
  { id: "tx3", reference: "TXN-000003", amount: 80000, method: "MTN MoMo", status: "Failed", routeId: "r1", createdAt: "2026-06-23T09:10:00Z" },
  { id: "tx4", reference: "TXN-000004", amount: 120000, method: "Airtel Money", status: "Success", routeId: "r3", createdAt: "2026-06-23T09:20:00Z" },
];

export const REFUNDS: RefundRequest[] = [
  { id: "ref1", transactionId: "tx3", amount: 80000, reason: "Failed transaction", status: "Pending", requestedBy: "u7", createdAt: "2026-06-23T09:15:00Z" },
];

export const FARE_RULES: FareRule[] = [
  { id: "f1", routeId: "r1", baseFare: 80000, effectiveFrom: "2026-01-01", status: "Active" },
  { id: "f2", routeId: "r2", baseFare: 150000, maxFare: 300000, effectiveFrom: "2026-01-01", status: "Active" },
  { id: "f3", routeId: "r3", baseFare: 120000, effectiveFrom: "2026-06-01", status: "Active" },
];
