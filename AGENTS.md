# AGENTS.md — E-Bus Xpress Admin Console

## Project Context

**Project:** E-Bus Xpress Admin Console  
**Product type:** Unified internal admin web app  
**Domain:** Public electric bus transport operations  
**Primary users:** Operations, finance, fleet, maintenance, customer support, accessibility, compliance, and executive teams  

E-Bus Xpress provides affordable electric bus transportation in Uganda. The system supports public commuter routes, route scheduling, dispatching, fleet management, charging, fare revenue, cashless payments, maintenance, incidents, customer support, and inclusive passenger assistance for people with disabilities and elderly passengers.

This admin web app combines three originally separate internal systems into one role-based platform:

1. Operations Control Center
2. Admin & Finance Platform
3. Fleet & Maintenance Platform

The unified platform should be built as **one admin web app with numerous roles and permission-scoped workspaces**, not as three disconnected applications.

Recommended product name:

```txt
E-Bus Xpress Admin Console
```

Recommended subtitle:

```txt
Operations, Finance, Fleet & Service Management
```

---

## Core Product Principle

Build a **multi-role command platform**, not a generic admin dashboard.

Every user should see only the modules, data, actions, and reports relevant to their role. Role-based restrictions must be enforced in both the frontend and backend.

Permission enforcement must happen at four levels:

1. Navigation visibility
2. Page access
3. Action/button access
4. Backend API authorization

Do not rely on frontend-only hiding for security.

---

## Known Service Information

Initial route and service information should be represented in seed/demo data where useful.

### Greater Kampala Metropolitan Area Route

```txt
Route: City Square → Nakawa → Ntinda → Bukoto → Kamwokya → Wandegeya
Operating pattern: Runs throughout the day
Fare: As low as UGX 800
```

### Jinja–Iganga Route

```txt
Route: Jinja Clive Road/Taxi Park ↔ Iganga Bus Park
Operating hours: Daily, 6:30 AM to 8:00 PM
Maximum fare: UGX 3,000

Departures from Jinja:
- 6:30 AM
- 8:30 AM
- 10:30 AM
- 1:30 PM
- 3:30 PM
- 5:30 PM
- 6:30 PM

Departures from Iganga:
- 8:00 AM
- 10:00 AM
- 12:00 Noon
- 2:45 PM
- 5:00 PM
- 7:00 PM
- 8:00 PM
```

### Jinja–Buwenge Corridor

```txt
Operating hours: Daily, 6:30 AM to 9:00 PM
Service pattern: 6 electric rotations per day in each direction
```

---

## Accessibility and Inclusion Requirement

Accessibility is a first-class product requirement.

The platform must support public bus passengers, elderly passengers, passengers with disabilities, caregivers, and people requiring assisted travel.

Do not treat accessibility as a minor checkbox. Build dedicated data models, workflows, alerts, and reports for:

- Wheelchair boarding support
- Elderly passenger support
- Mobility assistance
- Visual impairment support
- Hearing impairment support
- Pregnant passenger support
- Caregiver-accompanied travel
- Stop navigation support
- Accessible bus assignment
- Ramp/lift status
- Priority seating readiness
- Crew assistance confirmation
- Accessibility complaints and audit reporting

---

## Recommended Frontend Stack

Use this stack unless the project owner explicitly changes direction:

```txt
Framework: React
Language: TypeScript
Bundler: Vite
Styling: Tailwind CSS
Component system: shadcn/ui or Material UI
Server state: TanStack Query
Client state: Zustand or Redux Toolkit
Forms: React Hook Form + Zod
Tables: TanStack Table
Charts: Recharts or Apache ECharts
Maps: Mapbox, Google Maps, or Leaflet/OpenStreetMap
Realtime: WebSocket/SSE client support
```

Prefer TypeScript strictness, typed route definitions, typed API clients, reusable permission guards, and modular feature folders.

---

## Suggested Web App Structure

Use a workspace-based IA rather than one flat sidebar.

```txt
src/
  app/
    router/
    providers/
    layouts/
    guards/
  components/
    ui/
    forms/
    tables/
    charts/
    maps/
    status/
  config/
    navigation.ts
    permissions.ts
    routes.ts
    feature-flags.ts
  features/
    dashboard/
    operations/
    dispatch/
    routes/
    trips/
    incidents/
    fleet/
    charging/
    maintenance/
    depots/
    people/
    finance/
    fares/
    passenger-care/
    accessibility/
    reports/
    system-admin/
    audit/
  lib/
    api/
    auth/
    rbac/
    date-time/
    money/
    validators/
    formatters/
  services/
    api-client.ts
    realtime-client.ts
  types/
    domain.ts
    permissions.ts
    api.ts
```

Feature folders should contain their own pages, components, schemas, hooks, and service calls where appropriate.

Example:

```txt
features/dispatch/
  pages/
  components/
  hooks/
  schemas/
  services/
  types.ts
```

---

## Sidebar and Navigation Model

Recommended sidebar groups:

```txt
Dashboard

Operations
- Live Control Center
- Live Map
- Routes & Stops
- Schedules
- Dispatch Board
- Trips
- Incidents

Fleet
- Buses
- Fleet Availability
- Charging & Energy
- Maintenance
- Work Orders
- Depots
- Parts & Inventory

People
- Drivers
- Crew
- Technicians
- Admin Users
- Shifts & Attendance

Finance
- Revenue Dashboard
- Transactions
- Reconciliation
- Refunds
- Fare Management
- Reports

Passenger Care
- Support Tickets
- Lost & Found
- Accessibility Requests
- Passenger Feedback

Analytics
- Operations Reports
- Finance Reports
- Fleet Reports
- Maintenance Reports
- Accessibility Reports

System
- Roles & Permissions
- Company Settings
- Audit Logs
- Integrations
```

Navigation must be generated from role/permission rules, not hard-coded per user.

---

## Core Workspaces

The app should behave like one platform with these internal workspaces:

```txt
Operations Workspace
Finance Workspace
Fleet Workspace
Passenger Care Workspace
Accessibility Workspace
System Admin Workspace
Executive Analytics Workspace
```

Each role should land on the most relevant dashboard after login.

---

## Role-Based Default Landing Pages

```txt
Super Admin → Global Command Dashboard
Operations Manager → Operations Control Center
Dispatcher → Dispatch Board
Route Supervisor → Assigned Route Dashboard
Customer Support Agent → Support Ticket Inbox
Safety & Incident Officer → Incident Center
Finance Manager → Revenue Dashboard
Accountant → Reconciliation Workspace
Fare & Pricing Admin → Fare Management
HR / Staff Admin → Staff Management
Compliance / Audit Officer → Compliance Dashboard
Fleet Manager → Fleet Dashboard
Maintenance Manager → Maintenance Dashboard
Technician / Mechanic → My Work Orders
Battery & Charging Officer → Charging Dashboard
Depot Manager → Depot Readiness Dashboard
Accessibility & Assisted Travel Officer → Assisted Travel Dashboard
Executive Viewer → Executive Analytics Dashboard
```

---

## Recommended MVP Roles

For the first production-ready build, prioritize:

1. Super Admin
2. Operations Manager
3. Dispatcher
4. Fleet Manager
5. Maintenance Manager
6. Finance Manager
7. Customer Support Agent
8. Accessibility & Assisted Travel Officer
9. Executive Viewer

Secondary roles can be added after the core workflows are stable:

- Route Supervisor
- Accountant
- Fare & Pricing Admin
- HR / Staff Admin
- Compliance / Audit Officer
- Technician / Mechanic
- Battery & Charging Officer
- Depot Manager
- Safety & Incident Officer

---

## Role Hierarchy

```txt
Super Admin
│
├── Operations Manager
│   ├── Dispatcher
│   ├── Route Supervisor
│   ├── Safety & Incident Officer
│   └── Accessibility & Assisted Travel Officer
│
├── Admin & Finance Manager
│   ├── Finance Manager
│   ├── Accountant
│   ├── Fare & Pricing Admin
│   ├── HR / Staff Admin
│   └── Compliance / Audit Officer
│
├── Fleet Manager
│   ├── Maintenance Manager
│   │   └── Technician / Mechanic
│   ├── Battery & Charging Officer
│   └── Depot Manager
│
└── Executive / Management Viewer
```

---

# Role Specifications

## 1. Super Admin / Platform Owner

### Purpose

Controls the full platform, system configuration, users, permissions, audit logs, operations, finance, fleet, and governance.

### Dashboard

Show:

- Total active buses
- Active trips today
- Delayed trips
- Cancelled trips
- Revenue today
- Revenue by route
- Open incidents
- Open maintenance issues
- Offline buses
- Driver/crew attendance status
- Pending refund approvals
- Accessibility assistance cases
- System health
- Audit log summary

### Core Features

- Manage all users and roles
- Manage all routes and schedules
- Manage all buses and depots
- Manage all fares
- Access all financial records
- Access all support cases
- Access all maintenance records
- Configure integrations
- View/export audit logs

### Permissions

```txt
admin.full_access
admin.users.manage
admin.roles.manage
admin.settings.manage
admin.audit.view
operations.full_access
fleet.full_access
finance.full_access
passenger_care.full_access
accessibility.full_access
```

### Restrictions

Dangerous actions should require confirmation or approval flows. Audit logs should not be deletable from normal product UI.

---

## 2. Operations Manager

### Purpose

Oversees daily bus movement, route performance, dispatch, staff readiness, incidents, and service reliability.

### Dashboard

Show:

- Trips scheduled today
- Active trips
- Delayed trips
- Cancelled trips
- Route punctuality
- Bus availability
- Driver/crew attendance
- Active incidents
- Passenger load trends
- Accessibility assistance requests
- Route-level service health

### Daily Workflows

- Morning readiness check
- Monitor live service
- Handle delays and disruptions
- Request replacement buses
- Escalate incidents
- Notify passengers through app/SMS/push

### Permissions

```txt
operations.dashboard.view
operations.live_map.view
operations.dispatch.view
operations.dispatch.manage
operations.trips.manage
operations.routes.view
operations.schedules.manage
operations.incidents.manage
operations.alerts.broadcast
drivers.view
crew.view
fleet.buses.view
accessibility.requests.view
```

### Restrictions

Cannot approve refunds, change payment settings, create Super Admins, or delete audit records.

---

## 3. Dispatcher

### Purpose

Executes daily transport operations by assigning buses, drivers, and crew to scheduled trips.

### Dashboard

Show:

- Today’s dispatch board
- Upcoming departures
- Unassigned trips
- Available buses
- Available drivers
- Available crew
- Delayed departures
- Active trips
- Completed trips
- Standby buses
- Replacement requests

### Dispatch Board Statuses

```txt
Scheduled
Ready
Boarding
Departed
Delayed
Completed
Cancelled
```

### Trip Card Should Show

- Route
- Departure time
- Assigned bus
- Driver
- Crew
- Battery status
- Accessibility readiness
- Passenger load estimate
- Delay status

### Bus Eligibility Rules

Prevent bus assignment if:

- Battery is too low
- Bus is under maintenance
- Bus is already assigned
- Bus failed inspection
- Bus is not accessible but trip has an accessibility request
- Bus is not at the correct depot
- Required documents are expired

### Driver Eligibility Rules

Prevent driver assignment if:

- License expired
- Driver suspended
- Driver already assigned
- Driver exceeded shift hours
- Driver has not checked in
- Driver lacks route clearance

### Permissions

```txt
operations.dispatch.view
operations.dispatch.manage
operations.trips.update_status
operations.driver_assignment.manage
operations.crew_assignment.manage
fleet.buses.view
drivers.view
crew.view
incidents.create
accessibility.requests.view
```

### Restrictions

Cannot change fares, approve refunds, edit financial records, create admin users, or override maintenance locks unless explicitly authorized.

---

## 4. Route Supervisor

### Purpose

Manages performance, service quality, stops, schedules, and issues for assigned routes or corridors.

### Dashboard

Show:

- Assigned routes
- Active buses on route
- Route punctuality
- Passenger demand
- Delays by stop
- Complaints by route
- Accessibility requests
- Route incidents
- Fare performance
- Daily completed trips

### Route Health Score Inputs

- On-time performance
- Trip completion rate
- Passenger complaints
- Incident count
- Accessibility readiness
- Bus availability
- Average delay
- Revenue performance

### Stop Management Data

Each stop should include:

- Stop name
- GPS location
- Accessibility status
- Passenger demand
- Average wait time
- Active alerts
- Nearby incidents
- Route connections

### Permissions

```txt
operations.routes.view
operations.routes.assigned_manage
operations.stops.manage
operations.trips.view
operations.incidents.create
passenger.feedback.view
passenger.accessibility.view
```

### Restrictions

Cannot manage routes outside assigned corridors, approve finance actions, change system-wide fare rules, or override fleet maintenance locks.

---

## 5. Customer Support Agent

### Purpose

Handles passenger issues, complaints, refund requests, lost items, accessibility assistance, payment support, and app support.

### Dashboard

Show:

- Open tickets
- Urgent tickets
- Refund requests
- Lost and found cases
- Accessibility assistance cases
- Payment complaints
- Unresolved complaints by route
- SLA overdue tickets
- Passenger satisfaction score

### Ticket Categories

```txt
Payment issue
Refund request
Missed bus
Driver complaint
Crew complaint
Lost item
Accessibility assistance
Elderly passenger support
App login issue
Fare issue
Safety complaint
Route delay complaint
General feedback
```

### Core Workflows

- Create support ticket
- Link ticket to passenger, trip, bus, route, driver, or crew
- Create refund request
- Track lost and found
- Escalate safety complaints
- Coordinate accessibility support

### Permissions

```txt
passenger.support.view
passenger.support.manage
passenger.ticket.create
passenger.ticket.update
passenger.refund.request
passenger.accessibility.manage
payments.transactions.view_limited
operations.trips.view_limited
```

### Restrictions

Cannot approve refunds directly unless assigned, edit fares, change trip status, assign drivers, modify bus records, or access full financial reports.

---

## 6. Safety & Incident Officer

### Purpose

Handles safety incidents, passenger safety, road incidents, driver conduct cases, emergency response, and investigation records.

### Dashboard

Show:

- Open incidents
- Critical incidents
- Accidents
- Passenger injuries
- Driver conduct cases
- Bus safety faults
- Emergency alerts
- Incident response status
- Incident severity trends

### Incident Types

```txt
Road accident
Bus breakdown
Passenger injury
Driver misconduct
Crew misconduct
Harassment complaint
Accessibility failure
Medical emergency
Security issue
Overcrowding safety risk
Vehicle fire/smoke
Charging safety issue
Route hazard
```

### Core Workflows

- Intake incident
- Classify severity
- Link incident to route/trip/bus/driver/crew/passenger
- Attach evidence
- Request statements
- Add root cause
- Add corrective action
- Close incident with report

### Permissions

```txt
safety.incidents.view
safety.incidents.manage
safety.evidence.manage
safety.reports.generate
drivers.conduct.view
drivers.conduct.update
fleet.safety.view
operations.trips.view
```

### Restrictions

Cannot approve refunds, change fare rules, create system admins, or delete incident records.

---

## 7. Finance Manager

### Purpose

Oversees revenue, payments, reconciliation, refunds, financial controls, fare income, and financial reporting.

### Dashboard

Show:

- Today’s revenue
- Revenue by route
- Revenue by bus
- Revenue by payment method
- MTN MoMo collections
- Airtel Money collections
- Failed transactions
- Pending refunds
- Reconciliation status
- Fare leakage indicators
- Daily settlement summary

### Payment Methods

Initial payment channels:

```txt
MTN MoMo
Airtel Money
Card payments, optional later
Company wallet, optional later
QR ticket payment, optional later
```

### Core Workflows

- Review daily revenue
- Compare expected vs actual revenue
- Reconcile provider settlements
- Review failed transactions
- Approve or reject refund requests
- Export finance reports

### Permissions

```txt
finance.dashboard.view
finance.transactions.view
finance.reconciliation.manage
finance.refunds.approve
finance.reports.generate
finance.exports.create
payments.settlements.view
fares.view
```

### Restrictions

Cannot assign buses, change trip status, edit maintenance records, close safety incidents, or create Super Admins.

---

## 8. Accountant

### Purpose

Handles transaction records, settlement verification, export files, expense entries, and accounting summaries.

### Dashboard

Show:

- Transactions pending review
- Reconciliation exceptions
- Daily revenue summary
- Refund records
- Settlement status
- Export status
- Expense entries
- Accounting period status

### Core Workflows

- Search and review payments
- Flag suspicious transactions
- Compare internal records with provider settlement files
- Prepare reconciliation exception reports
- Record operational expenses
- Attach receipts

### Permissions

```txt
finance.transactions.view
finance.transactions.comment
finance.reconciliation.view
finance.reconciliation.update
finance.exports.create
finance.expenses.manage
finance.reports.view
```

### Restrictions

Cannot approve high-value refunds, change fare settings, create payment integrations, modify operations data, or delete finance records.

---

## 9. Fare & Pricing Admin

### Purpose

Manages fares, route pricing, fare caps, promotions, and special fare categories.

### Dashboard

Show:

- Active fare rules
- Pending fare changes
- Fare by route
- Promotional fares
- Discount categories
- Fare change history
- Revenue impact preview
- Fare complaints

### Core Workflows

- Create route fare rules
- Configure fare caps
- Configure stop-to-stop pricing
- Configure discounts
- Simulate revenue impact
- Submit fare changes for approval
- Schedule fare activation
- Roll back fare changes

### Initial Fare Rules

```txt
GKMA city route:
- Fare from UGX 800
- Supports route/stop-based pricing

Jinja-Iganga:
- Maximum fare UGX 3,000

Jinja-Buwenge:
- Corridor fare rules to be configured
```

### Permissions

```txt
finance.fares.view
finance.fares.create
finance.fares.update
finance.fares.submit_for_approval
finance.fares.simulate
finance.fares.history.view
```

### Restrictions

Cannot approve their own high-impact fare changes, modify payment provider settings, assign trips, close safety incidents, or delete fare history.

---

## 10. HR / Staff Admin

### Purpose

Manages staff records, driver profiles, crew profiles, attendance, shifts, certifications, and internal onboarding.

### Dashboard

Show:

- Active staff
- Drivers on duty
- Crew on duty
- Absent staff
- Expiring licenses
- Expiring certifications
- Suspended staff
- Pending onboarding
- Shift coverage gaps

### Core Workflows

- Create staff profiles
- Upload staff documents
- Assign staff category, depot, and role
- Track driving permits and PSV licenses
- Track medical clearance
- Track safety and accessibility training
- Manage attendance and shifts

### Permissions

```txt
staff.view
staff.manage
drivers.records.manage
crew.records.manage
technicians.records.manage
staff.attendance.manage
staff.documents.manage
staff.certifications.manage
```

### Restrictions

Cannot view full payment settlements, approve refunds, change fares, dispatch buses unless explicitly permitted, or access unnecessary sensitive passenger data.

---

## 11. Compliance / Audit Officer

### Purpose

Ensures the company follows internal policies, transport rules, finance controls, safety rules, and accessibility commitments.

### Dashboard

Show:

- Audit events
- Compliance exceptions
- Expired bus documents
- Expired driver licenses
- Unresolved incidents
- Refund exceptions
- Fare change logs
- Accessibility compliance status
- Safety corrective actions

### Core Workflows

- Search audit logs
- Review before/after changes
- Export audit evidence
- Review expired licenses and inspections
- Review refund approvals
- Review fare changes
- Create compliance cases
- Track corrective actions

### Permissions

```txt
audit.logs.view
audit.exports.create
compliance.dashboard.view
compliance.cases.manage
fleet.compliance.view
staff.compliance.view
finance.audit.view
safety.audit.view
accessibility.audit.view
```

### Restrictions

Cannot usually modify operational records directly, approve transactions, dispatch buses, change fare rules, or delete audit logs.

---

## 12. Fleet Manager

### Purpose

Oversees bus availability, allocation, utilization, battery readiness, route assignment, depot readiness, and long-term fleet planning.

### Dashboard

Show:

- Total buses
- Available buses
- Active buses
- Buses under maintenance
- Buses charging
- Offline buses
- Low battery buses
- Bus utilization
- Route allocation
- Fleet downtime
- Inspection status

### Bus Profile Fields

```txt
Bus ID
Registration number
VIN/chassis number
Manufacturer
Model
Year
Seating capacity
Standing capacity
Wheelchair capacity
Depot
Current route
Current driver
Battery level
Battery health
Mileage
Last inspection
Next inspection
Maintenance status
Insurance status
Accessibility equipment status
```

### Core Workflows

- Fleet readiness check
- Assign buses to depot or route category
- Mark bus available/unavailable
- Review bus utilization
- Track downtime
- Track inspection and insurance status
- Flag accessibility-priority buses

### Permissions

```txt
fleet.dashboard.view
fleet.buses.view
fleet.buses.manage
fleet.assignment.manage
fleet.documents.manage
fleet.availability.manage
fleet.reports.generate
charging.status.view
maintenance.status.view
```

### Restrictions

Cannot approve refunds, change fares, manage passenger tickets, change payment provider settings, or close finance records.

---

## 13. Maintenance Manager

### Purpose

Controls preventive maintenance, corrective repairs, work orders, inspections, parts usage, technician assignments, and roadworthiness.

### Dashboard

Show:

- Open work orders
- Critical faults
- Buses under maintenance
- Preventive maintenance due
- Technician workload
- Parts shortages
- Average downtime
- Overdue repairs
- Safety-critical issues

### Work Order Statuses

```txt
Reported
Triaged
Assigned
In Progress
Waiting for Parts
Completed
Verified
Returned to Service
Cancelled
```

### Core Workflows

- Create work order
- Assign technician
- Block bus from dispatch
- Schedule preventive maintenance
- Review technician notes
- Approve repair completion
- Mark bus roadworthy
- Return bus to fleet

### Permissions

```txt
maintenance.dashboard.view
maintenance.work_orders.create
maintenance.work_orders.manage
maintenance.inspections.manage
maintenance.technicians.assign
maintenance.parts.manage
fleet.buses.update_maintenance_status
fleet.availability.block
fleet.availability.release
```

### Restrictions

Cannot approve refunds, change fare rules, modify passenger support cases, or override financial records.

---

## 14. Technician / Mechanic

### Purpose

Performs inspections, repairs, diagnosis, parts replacement, and maintenance documentation.

### Dashboard

Show:

- Assigned work orders
- Priority tasks
- Overdue tasks
- Bus details
- Required inspection checklist
- Parts requested
- Maintenance notes
- Completed tasks

### Inspection Checklist

Include at least:

- Tire condition
- Brake system
- Steering
- Lights
- Doors
- Ramp/lift
- Air conditioning
- Passenger display
- Audio announcements
- Battery visible condition
- Charging port
- Emergency equipment

### Core Workflows

- Open assigned work order
- Add diagnosis
- Add repair notes
- Request parts
- Upload photos
- Complete checklist
- Submit completion

### Permissions

```txt
maintenance.work_orders.view_assigned
maintenance.work_orders.update_assigned
maintenance.inspections.complete
maintenance.parts.request
maintenance.photos.upload
fleet.buses.view_assigned
```

### Restrictions

Cannot mark bus fully roadworthy without manager verification unless authorized, assign work orders to others, approve procurement, access finance records, or modify fare/route settings.

---

## 15. Battery & Charging Officer

### Purpose

Manages electric bus charging readiness, charging schedules, depot chargers, battery health, energy usage, and charging incidents.

### Dashboard

Show:

- Buses charging
- Buses waiting to charge
- Low battery buses
- Chargers online/offline
- Charging sessions
- Energy consumed today
- Charging failures
- Battery health alerts
- Buses ready for next trip
- Charging cost estimate

### Charging Rules

Warn or block if:

- Bus battery is too low for assigned route
- Bus is assigned before charge completion
- Charger is offline
- Charging session failed
- Battery temperature is abnormal
- Bus has repeated charging failures

### Core Workflows

- Plan charging by departure schedule
- Assign bus to charger
- Monitor charging progress
- Detect failed sessions
- Block bus from dispatch if insufficiently charged
- Flag battery for inspection

### Permissions

```txt
charging.dashboard.view
charging.sessions.manage
charging.schedule.manage
charging.chargers.manage
charging.energy.view
battery.health.view
battery.alerts.manage
fleet.buses.view
fleet.availability.update_charging_status
```

### Restrictions

Cannot approve refunds, change fares, assign drivers, manage passenger tickets, or delete maintenance history.

---

## 16. Depot Manager

### Purpose

Manages physical depot readiness: buses parked, charged, cleaned, inspected, assigned, and ready for departure.

### Dashboard

Show:

- Buses at depot
- Buses ready
- Buses charging
- Buses awaiting cleaning
- Buses under inspection
- Departures from depot
- Driver handover status
- Depot incidents
- Depot inventory
- Overnight parking status

### Bus Readiness Checklist

Include:

- Bus parked correctly
- Bus cleaned
- Bus charged
- Bus inspected
- Driver assigned
- Crew assigned
- Route board/display ready
- Accessibility equipment working
- Emergency equipment available

### Core Workflows

- Confirm bus readiness
- Confirm driver handover
- Confirm crew boarded
- Report depot incidents
- Notify dispatcher of departure risk

### Permissions

```txt
depots.dashboard.view
depots.assigned_manage
fleet.buses.view
fleet.readiness.update
charging.status.view
maintenance.status.view
operations.dispatch.view_limited
incidents.create
```

### Restrictions

Cannot manage other depots unless authorized, approve refunds, change fare rules, modify finance records, or create system roles.

---

## 17. Admin User / System Operator

### Purpose

Supports internal system administration without full Super Admin power.

### Dashboard

Show:

- Active users
- Login issues
- Pending invitations
- Locked accounts
- Role assignment requests
- System notifications
- Support configuration status

### Core Workflows

- Create internal user
- Assign limited role
- Assign depot/route scope
- Send invitations
- Suspend user
- Unlock account
- Reset MFA
- View recent login

### Permissions

```txt
admin.users.view
admin.users.create
admin.users.update
admin.invitations.manage
admin.roles.assign_limited
admin.access_logs.view
```

### Restrictions

Cannot give themselves Super Admin, delete audit logs, approve finance transactions, change fare rules unless assigned, or access passenger financial details unnecessarily.

---

## 18. Executive / Management Viewer

### Purpose

Read-only leadership role for directors, investors, board members, or senior managers.

### Dashboard

Show:

- Total revenue
- Route performance
- Fleet utilization
- Passenger growth
- Trip completion rate
- Incident trends
- Maintenance cost
- Energy cost
- Accessibility service performance
- Customer satisfaction

### Permissions

```txt
executive.dashboard.view
reports.operations.view
reports.finance.view_summary
reports.fleet.view_summary
reports.safety.view_summary
reports.accessibility.view_summary
```

### Restrictions

Cannot edit data, dispatch buses, approve refunds, change fares, modify users, or close incidents.

---

## 19. Accessibility & Assisted Travel Officer

### Purpose

Ensures elderly passengers, passengers with disabilities, and passengers needing assistance receive safe and dignified service.

### Dashboard

Show:

- Active assistance requests
- Upcoming assisted trips
- Wheelchair boarding requests
- Elderly passenger assistance requests
- Unassigned assistance cases
- Accessibility complaints
- Bus accessibility readiness
- Stop accessibility issues
- Crew response status

### Assistance Categories

```txt
Wheelchair boarding
Elderly boarding support
Visual impairment support
Hearing impairment support
Mobility assistance
Medical condition support
Pregnant passenger support
Caregiver-accompanied travel
Stop navigation support
```

### Core Workflows

- Manage assistance request
- Link assistance to route/trip
- Notify dispatcher
- Confirm accessible bus assignment
- Confirm crew awareness
- Track assistance completion
- Review accessibility complaints
- Recommend staff training

### Accessibility Readiness Checks

Verify:

- Wheelchair ramp/lift working
- Priority seats available
- Audio announcement available
- Visual display available
- Crew trained
- Stop accessible
- Boarding assistance available

### Permissions

```txt
accessibility.dashboard.view
accessibility.requests.manage
accessibility.bus_status.view
accessibility.stop_status.manage
accessibility.complaints.manage
accessibility.reports.generate
operations.trips.view
fleet.buses.view
passenger.support.view
```

### Restrictions

Cannot approve refunds unless assigned, change fares, dispatch buses directly unless role includes dispatch permission, or modify finance records.

---

# Permission Naming Rules

Use dot-based permission names.

Recommended pattern:

```txt
domain.resource.action
```

Examples:

```txt
operations.dispatch.manage
fleet.buses.view
finance.refunds.approve
accessibility.requests.manage
audit.logs.view
```

Avoid vague permissions like:

```txt
admin
manage_all
can_edit
```

Prefer explicit, testable permissions.

---

## Core Permission Catalog

```txt
operations.dashboard.view
operations.live_map.view
operations.dispatch.view
operations.dispatch.manage
operations.trips.view
operations.trips.manage
operations.trips.update_status
operations.routes.view
operations.routes.manage
operations.routes.assigned_manage
operations.stops.manage
operations.schedules.manage
operations.incidents.manage
operations.alerts.broadcast

fleet.dashboard.view
fleet.buses.view
fleet.buses.manage
fleet.assignment.manage
fleet.documents.manage
fleet.availability.manage
fleet.availability.block
fleet.availability.release
fleet.reports.generate
fleet.safety.view
fleet.compliance.view
fleet.readiness.update

charging.dashboard.view
charging.sessions.manage
charging.schedule.manage
charging.chargers.manage
charging.energy.view
charging.status.view
battery.health.view
battery.alerts.manage

maintenance.dashboard.view
maintenance.work_orders.create
maintenance.work_orders.manage
maintenance.work_orders.view_assigned
maintenance.work_orders.update_assigned
maintenance.inspections.manage
maintenance.inspections.complete
maintenance.technicians.assign
maintenance.parts.manage
maintenance.parts.request
maintenance.photos.upload

finance.dashboard.view
finance.transactions.view
finance.transactions.comment
finance.reconciliation.view
finance.reconciliation.update
finance.reconciliation.manage
finance.refunds.approve
finance.reports.view
finance.reports.generate
finance.exports.create
finance.expenses.manage
finance.audit.view
finance.fares.view
finance.fares.create
finance.fares.update
finance.fares.submit_for_approval
finance.fares.simulate
finance.fares.history.view

payments.transactions.view_limited
payments.settlements.view

passenger.support.view
passenger.support.manage
passenger.ticket.create
passenger.ticket.update
passenger.refund.request
passenger.feedback.view
passenger.accessibility.view
passenger.accessibility.manage

accessibility.dashboard.view
accessibility.requests.manage
accessibility.bus_status.view
accessibility.stop_status.manage
accessibility.complaints.manage
accessibility.reports.generate
accessibility.audit.view

staff.view
staff.manage
drivers.view
drivers.records.manage
drivers.conduct.view
drivers.conduct.update
crew.view
crew.records.manage
technicians.records.manage
staff.attendance.manage
staff.documents.manage
staff.certifications.manage
staff.compliance.view

safety.incidents.view
safety.incidents.manage
safety.evidence.manage
safety.reports.generate
safety.audit.view

admin.users.view
admin.users.create
admin.users.update
admin.users.manage
admin.roles.manage
admin.roles.assign_limited
admin.settings.manage
admin.invitations.manage
admin.access_logs.view
admin.audit.view
admin.full_access

compliance.dashboard.view
compliance.cases.manage

reports.operations.view
reports.finance.view_summary
reports.fleet.view_summary
reports.safety.view_summary
reports.accessibility.view_summary

executive.dashboard.view

audit.logs.view
audit.exports.create
```

---

# Core Domain Entities

The admin app should be designed around these domain entities:

```txt
User
Role
Permission
StaffProfile
DriverProfile
CrewProfile
TechnicianProfile
Route
Stop
Schedule
Trip
DispatchAssignment
Bus
Depot
ChargingStation
ChargingSession
BatteryHealthRecord
MaintenanceWorkOrder
InspectionChecklist
Part
Incident
SupportTicket
PassengerAssistanceRequest
AccessibilityComplaint
PaymentTransaction
RefundRequest
Settlement
FareRule
FareChangeRequest
AuditLog
ReportExport
Notification
```

---

# Key Functional Modules

## Command Dashboard

Global operational overview for leadership and Super Admins.

Must show live KPIs, alerts, and cross-functional summary cards.

## Live Operations Map

Shows live bus locations, active routes, bus stops, depots, disabled buses, incident locations, and assistance points.

## Routes & Schedules

Manages routes, stops, operating hours, timetables, departures, service frequency, and route status.

## Dispatch & Trip Management

Daily execution engine for assigning buses, drivers, and crew to trips.

## Drivers & Crew

Manages operational staff, licenses, shifts, training, attendance, route clearance, and conduct history.

## Fleet Management

Manages bus profiles, allocation, availability, documents, accessibility equipment, usage, and compliance.

## Charging & Energy Management

Manages electric charging sessions, charger status, battery readiness, state of charge, state of health, and charging costs.

## Maintenance & Workshop

Manages work orders, faults, inspections, technician assignments, parts, downtime, and roadworthiness.

## Payments & Revenue

Manages fare payments, MTN MoMo, Airtel Money, refunds, revenue reports, settlements, and reconciliation.

## Fare Management

Manages route fares, fare caps, promotions, discounts, approvals, fare simulation, and fare history.

## Customer Support & Passenger Care

Handles support tickets, lost and found, payment issues, trip complaints, passenger feedback, and accessibility support cases.

## Accessibility & Assisted Travel

Dedicated module for passenger assistance, accessibility complaints, bus readiness, stop readiness, and inclusion reporting.

## Reports & Analytics

Provides operations, finance, fleet, maintenance, safety, customer support, and accessibility reports.

## System Admin

Manages users, roles, permissions, settings, integrations, audit logs, and notification templates.

---

# UI/UX Guidelines

## Visual Direction

The app should feel like a professional transportation control system:

- Clean dashboards
- Clear status badges
- High-contrast operational alerts
- Map-first views where relevant
- Fast table scanning
- Dense but readable data layouts
- Mobile/tablet-friendly field workflows where helpful

## Status Badge Examples

Use consistent status colors and labels for:

```txt
Active
Delayed
Cancelled
Completed
Boarding
Departed
Available
Unavailable
Charging
Under Maintenance
Needs Inspection
Critical
Pending Approval
Resolved
Escalated
```

## Accessibility UX Requirements

The admin app itself should also be accessible:

- Keyboard navigation
- Clear focus states
- Sufficient color contrast
- Do not rely on color alone
- Use semantic headings
- Use ARIA labels for icon-only buttons
- Provide screen-reader-friendly table labels
- Support reduced motion where possible

---

# Data and Validation Rules

## Money

- Store money in minor units where possible.
- Always show currency, usually UGX.
- Do not use floating-point math for financial calculations.
- Reconciliation and refund actions must be auditable.

## Dates and Times

- Use Africa/Kampala as the primary operating timezone unless configured otherwise.
- Store timestamps in UTC in backend systems.
- Display local operational time in the UI.
- Be explicit with departure times and route operating hours.

## IDs and References

- Use stable IDs for buses, trips, routes, users, transactions, and incidents.
- Display human-readable references in UI, such as bus number, route code, trip code, and ticket number.

## Auditability

Every sensitive change should create an audit log:

- Fare change
- Refund approval/rejection
- User role change
- Trip cancellation
- Bus release to service
- Incident closure
- Payment reconciliation resolution
- Maintenance status change
- Accessibility complaint closure

---

# Important Business Rules

## Dispatch Rules

Do not allow dispatch assignment when:

- Bus is under maintenance
- Bus is not roadworthy
- Bus battery is below route threshold
- Bus has expired compliance documents
- Driver has expired license
- Driver is suspended
- Driver is not checked in
- Crew is not assigned where required
- Accessibility request exists but assigned bus lacks required accessibility readiness

## Maintenance Rules

- A bus can be blocked from dispatch by Maintenance Manager or authorized fleet role.
- Technician can submit completion but should not normally release bus to service without manager verification.
- Roadworthiness changes must be audited.

## Finance Rules

- Support agents can create refund requests but should not approve refunds by default.
- Refund approval must link to original transaction and support case.
- Reconciliation exceptions must keep evidence and resolution notes.

## Fare Rules

- Fare changes should support draft, review, approval, scheduled activation, and rollback.
- High-impact fare changes should not be self-approved by the same user who created them.
- Fare history must not be deleted.

## Accessibility Rules

- If a trip has an active wheelchair or mobility assistance request, dispatch should warn or block assignment of a non-accessible bus.
- Crew should receive visible assistance notes before boarding.
- Missed assistance should create an escalation and audit event.

---

# API and Integration Expectations

Prefer typed API clients and consistent server-state handling.

## API Client Rules

- Centralize API base URL configuration.
- Attach auth tokens or cookies through a single client layer.
- Normalize API errors.
- Use typed request/response DTOs.
- Use TanStack Query keys consistently.
- Do not duplicate fetch logic inside components.

## Realtime Updates

Realtime or near-realtime updates are expected for:

- Active bus locations
- Dispatch board
- Trip statuses
- Incidents
- Charging sessions
- Critical fleet alerts
- Accessibility assistance alerts

Use WebSocket, SSE, or polling depending on backend availability.

## External Integrations

Likely integrations:

```txt
MTN MoMo
Airtel Money
Map provider
SMS provider
Push notification provider
Email provider
Fleet telematics provider, optional
Charging system provider, optional
Accounting export, optional
```

---

# Reporting Requirements

The reporting system should eventually support:

```txt
Daily operations report
Route performance report
Trip punctuality report
Dispatch performance report
Incident report
Driver/crew attendance report
Accessibility operations report
Depot readiness report
Fleet availability report
Bus utilization report
Bus downtime report
Charging session report
Energy consumption report
Battery health report
Maintenance report
Parts usage report
Revenue report
Route revenue report
Bus revenue report
Refund report
Reconciliation report
Fare performance report
Support ticket report
Passenger satisfaction report
Audit report
Compliance exception report
Executive monthly performance report
```

Reports should support filters by date range, route, bus, depot, role, status, payment method, and severity where relevant.

---

# Testing Guidelines

For any feature, implement or plan tests for:

## Unit Tests

- Permission helper functions
- Fare calculations
- Dispatch eligibility logic
- Maintenance status transitions
- Finance formatting
- Date/time formatting
- Form validation schemas

## Integration Tests

- Page loads with correct role permissions
- API client handles errors
- Forms submit valid DTOs
- Restricted users cannot perform restricted actions

## E2E Tests

Prioritize:

- Dispatcher assigns bus/driver/crew to trip
- Maintenance Manager blocks and releases bus
- Customer Support creates refund request
- Finance Manager approves refund
- Accessibility Officer manages assistance request
- Super Admin creates user and assigns role
- Executive Viewer sees read-only dashboards

---

# Security Guidelines

- Never expose hidden actions just because the UI route is accessible.
- Always check permissions before rendering sensitive buttons.
- Always expect backend authorization to be the final enforcement layer.
- Do not log sensitive passenger or payment data unnecessarily.
- Mask payment references where appropriate.
- Keep audit logs immutable from normal UI flows.
- Use least-privilege role defaults.
- Avoid storing secrets in frontend code.

---

# Implementation Priorities

## Phase 1 — Core Admin Shell

- Auth layout
- Role-based routing
- Sidebar navigation
- Permission model
- Global dashboard shell
- Seed/demo data
- Shared UI components

## Phase 2 — MVP Operations

- Operations dashboard
- Dispatch board
- Routes and schedules
- Trips
- Live map placeholder or integration
- Driver/crew assignment

## Phase 3 — MVP Fleet and Maintenance

- Bus registry
- Fleet availability
- Maintenance work orders
- Bus status transitions
- Charging readiness basics

## Phase 4 — MVP Finance and Passenger Care

- Revenue dashboard
- Transactions
- Refund request workflow
- Reconciliation overview
- Support tickets
- Lost and found

## Phase 5 — Accessibility First-Class Module

- Assistance requests
- Accessible bus readiness
- Stop accessibility status
- Assistance alerts
- Accessibility reporting

## Phase 6 — Reporting and Hardening

- Report exports
- Audit logs
- Compliance views
- Advanced analytics
- Realtime updates
- Full backend integration

---

# Coding Standards

## TypeScript

- Use strict types.
- Avoid `any` unless absolutely necessary.
- Define domain types centrally or per feature.
- Validate form inputs with Zod.
- Keep DTOs explicit.

## React

- Prefer small components.
- Keep data-fetching in hooks/services, not deeply inside UI components.
- Use composition for cards, tables, filters, and actions.
- Avoid large monolithic page files.

## State Management

- Use TanStack Query for server state.
- Use Zustand/Redux only for client UI state such as selected workspace, filters, drawer state, or temporary workflow state.
- Do not duplicate server state unnecessarily.

## Styling

- Use consistent spacing and typography.
- Use reusable status badges.
- Keep dashboard cards visually consistent.
- Prefer responsive layouts.
- Design for large monitors, tablets, and field-office laptops.

---

# Do Not Do

Do not:

- Build three separate admin applications.
- Hard-code role dashboards without a permission model.
- Treat accessibility as optional.
- Allow frontend-only security.
- Let support agents approve refunds by default.
- Let technicians release buses to service without proper permission.
- Allow fare history or audit logs to be deleted from normal UI.
- Mix EVzone-specific concepts into this project unless the owner explicitly asks. This project is separate from EVzone.
- Assume private EV charging/CPO workflows. This is a public electric bus commuter operation.

---

# Expected Agent Behavior

When an AI/code agent works on this repository, it should:

1. Respect this document as the product and architecture guide.
2. Preserve role-based access patterns.
3. Ask fewer questions when the intended behavior is already specified here.
4. Implement features in modular feature folders.
5. Keep accessibility and elderly-passenger support first-class.
6. Keep finance, fare, refund, and audit workflows traceable.
7. Prefer realistic transport operations workflows over generic admin CRUD.
8. Use seed/demo data that reflects E-Bus Xpress routes and service patterns.
9. Avoid unrelated EVzone assumptions.
10. Update this AGENTS.md when major product direction changes.

---

# Glossary

```txt
OCC: Operations Control Center
GKMA: Greater Kampala Metropolitan Area
MoMo: Mobile Money
SOC: State of Charge
SOH: State of Health
SLA: Service Level Agreement
RBAC: Role-Based Access Control
DTO: Data Transfer Object
```

