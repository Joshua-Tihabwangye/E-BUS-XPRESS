import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { Accessibility, AlertCircle, Bus, MapPin } from "lucide-react";

export function AccessibilityDashboardPage() {
  const assistance = DataStore.assistanceRequests();
  const buses = DataStore.buses();
  const stops = DataStore.routes().flatMap((r) => r.stops);

  return (
    <div>
      <PageHeader title="Assisted Travel Dashboard" subtitle="Accessibility and inclusion operations" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Active Requests" value={assistance.filter((a) => a.status !== "Completed").length} icon={<Accessibility className="h-5 w-5" />} />
        <StatCard title="Wheelchair Boarding" value={assistance.filter((a) => a.category === "Wheelchair boarding").length} icon={<Bus className="h-5 w-5" />} />
        <StatCard title="Complaints" value={0} icon={<AlertCircle className="h-5 w-5" />} />
        <StatCard title="Accessible Stops" value={stops.filter((s) => s.accessible).length} icon={<MapPin className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Assisted Trips</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Passenger</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assistance.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>{a.category}</TableCell>
                    <TableCell className="font-medium">{a.passengerName}</TableCell>
                    <TableCell>{DataStore.route(a.routeId ?? "")?.code}</TableCell>
                    <TableCell><StatusBadge status={a.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bus Accessibility Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Wheelchair Capacity</TableHead>
                  <TableHead>Equipment</TableHead>
                  <TableHead>Battery</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buses.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium">{b.number}</TableCell>
                    <TableCell>{b.wheelchairCapacity}</TableCell>
                    <TableCell><StatusBadge status={b.accessibilityEquipmentStatus} /></TableCell>
                    <TableCell>{b.batteryLevel}%</TableCell>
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
