import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatUGX } from "@/lib/money";
import { formatDateTime } from "@/lib/date-time";
import {
  Bus,
  Route,
  Ticket,
  AlertCircle,
  BatteryWarning,
  Users,
  Banknote,
  Accessibility,
} from "lucide-react";

export function GlobalDashboardPage() {
  const buses = DataStore.buses();
  const trips = DataStore.trips();
  const incidents = DataStore.incidents();
  const transactions = DataStore.transactions();
  const assistance = DataStore.assistanceRequests();
  const workOrders = DataStore.workOrders();
  const routes = DataStore.routes();

  const activeTrips = trips.filter((t) => t.status === "Active" || t.status === "Departed" || t.status === "Boarding").length;
  const delayedTrips = trips.filter((t) => t.status === "Delayed").length;
  const cancelledTrips = trips.filter((t) => t.status === "Cancelled").length;
  const offlineBuses = buses.filter((b) => b.status === "Offline" || b.maintenanceStatus === "Critical").length;
  const revenueToday = transactions.filter((t) => t.status === "Success").reduce((sum, t) => sum + t.amount, 0);
  const openIncidents = incidents.filter((i) => i.status !== "Closed" && i.status !== "Resolved").length;
  const openMaintenance = workOrders.filter((w) => w.status !== "Returned to Service" && w.status !== "Cancelled").length;
  const activeAssistance = assistance.filter((a) => a.status !== "Completed").length;

  const revenueByRoute = routes.map((r) => ({
    route: `${r.code}: ${r.origin} - ${r.destination}`,
    revenue: transactions.filter((t) => t.routeId === r.id && t.status === "Success").reduce((s, t) => s + t.amount, 0),
  }));

  return (
    <div>
      <PageHeader title="Global Command Dashboard" subtitle="Cross-functional operational overview" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Buses" value={buses.filter((b) => b.status === "Active").length} icon={<Bus className="h-5 w-5" />} />
        <StatCard title="Active Trips" value={activeTrips} subtitle={`${delayedTrips} delayed · ${cancelledTrips} cancelled`} icon={<Route className="h-5 w-5" />} />
        <StatCard title="Revenue Today" value={formatUGX(revenueToday)} icon={<Banknote className="h-5 w-5" />} />
        <StatCard title="Open Incidents" value={openIncidents} subtitle={`${openMaintenance} open work orders`} icon={<AlertCircle className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue by Route</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {revenueByRoute.map((r) => (
                  <TableRow key={r.route}>
                    <TableCell>{r.route}</TableCell>
                    <TableCell className="text-right font-medium">{formatUGX(r.revenue)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <StatCard title="Offline / Critical Buses" value={offlineBuses} icon={<BatteryWarning className="h-5 w-5" />} />
          <StatCard title="Pending Refunds" value={DataStore.refunds().filter((r) => r.status === "Pending").length} icon={<Ticket className="h-5 w-5" />} />
          <StatCard title="Assistance Cases" value={activeAssistance} icon={<Accessibility className="h-5 w-5" />} />
          <StatCard title="Staff on Duty" value={DataStore.drivers().filter((d) => d.checkedIn).length + DataStore.crew().filter((c) => c.checkedIn).length} icon={<Users className="h-5 w-5" />} />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incidents.slice(0, 5).map((i) => (
                  <TableRow key={i.id}>
                    <TableCell>{i.type}</TableCell>
                    <TableCell><StatusBadge status={i.severity} /></TableCell>
                    <TableCell><StatusBadge status={i.status} /></TableCell>
                    <TableCell className="text-slate-500">{formatDateTime(i.createdAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Issue</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workOrders.slice(0, 5).map((w) => (
                  <TableRow key={w.id}>
                    <TableCell>{DataStore.bus(w.busId)?.number}</TableCell>
                    <TableCell>{w.title}</TableCell>
                    <TableCell><StatusBadge status={w.status} /></TableCell>
                    <TableCell><StatusBadge status={w.priority} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
