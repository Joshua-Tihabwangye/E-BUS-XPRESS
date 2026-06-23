import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatUGX } from "@/lib/money";
import { Gauge, Bus, AlertCircle, Clock, Users, Accessibility } from "lucide-react";

export function OperationsDashboardPage() {
  const trips = DataStore.trips();
  const transactions = DataStore.transactions().filter((t) => t.status === "Success");
  const incidents = DataStore.incidents();
  const assistance = DataStore.assistanceRequests();

  const scheduled = trips.filter((t) => t.status === "Scheduled").length;
  const active = trips.filter((t) => t.status === "Active" || t.status === "Departed").length;
  const delayed = trips.filter((t) => t.status === "Delayed").length;
  const cancelled = trips.filter((t) => t.status === "Cancelled").length;

  return (
    <div>
      <PageHeader title="Operations Control Center" subtitle="Daily service overview and performance" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Scheduled Today" value={scheduled} icon={<Clock className="h-5 w-5" />} />
        <StatCard title="Active Trips" value={active} icon={<Bus className="h-5 w-5" />} />
        <StatCard title="Delayed" value={delayed} icon={<AlertCircle className="h-5 w-5" />} />
        <StatCard title="Cancelled" value={cancelled} icon={<Gauge className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Live Trip Status</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Trip</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Departure</TableHead>
                  <TableHead>Bus</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trips.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.code}</TableCell>
                    <TableCell>{DataStore.route(t.routeId)?.code}</TableCell>
                    <TableCell>{t.departureTime}</TableCell>
                    <TableCell>{DataStore.bus(t.busId ?? "")?.number ?? "—"}</TableCell>
                    <TableCell><StatusBadge status={t.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <StatCard title="Revenue Today" value={formatUGX(transactions.reduce((s, t) => s + t.amount, 0))} icon={<Gauge className="h-5 w-5" />} />
          <StatCard title="Open Incidents" value={incidents.filter((i) => i.status !== "Closed" && i.status !== "Resolved").length} icon={<AlertCircle className="h-5 w-5" />} />
          <StatCard title="Staff on Duty" value={DataStore.drivers().filter((d) => d.checkedIn).length + DataStore.crew().filter((c) => c.checkedIn).length} icon={<Users className="h-5 w-5" />} />
          <StatCard title="Assistance Requests" value={assistance.filter((a) => a.status !== "Completed").length} icon={<Accessibility className="h-5 w-5" />} />
        </div>
      </div>
    </div>
  );
}
