import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatDate } from "@/lib/date-time";
import { Bus, BatteryWarning, Wrench, Zap, AlertTriangle } from "lucide-react";

export function FleetDashboardPage() {
  const buses = DataStore.buses();

  return (
    <div>
      <PageHeader title="Fleet Dashboard" subtitle="Bus availability, utilization, and readiness" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Buses" value={buses.length} icon={<Bus className="h-5 w-5" />} />
        <StatCard title="Available" value={buses.filter((b) => b.status === "Available").length} icon={<Bus className="h-5 w-5" />} />
        <StatCard title="Active" value={buses.filter((b) => b.status === "Active").length} icon={<Zap className="h-5 w-5" />} />
        <StatCard title="Under Maintenance" value={buses.filter((b) => b.maintenanceStatus === "Under Maintenance").length} icon={<Wrench className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Charging" value={buses.filter((b) => b.status === "Charging").length} icon={<Zap className="h-5 w-5" />} />
        <StatCard title="Offline" value={buses.filter((b) => b.status === "Offline").length} icon={<Bus className="h-5 w-5" />} />
        <StatCard title="Low Battery" value={buses.filter((b) => b.batteryLevel < 40).length} icon={<BatteryWarning className="h-5 w-5" />} />
        <StatCard title="Needs Inspection" value={buses.filter((b) => b.maintenanceStatus === "Needs Inspection").length} icon={<AlertTriangle className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Bus Status Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Depot</TableHead>
                  <TableHead>Battery</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Next Inspection</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buses.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium">{b.number}</TableCell>
                    <TableCell>{DataStore.depots().find((d) => d.id === b.depotId)?.name}</TableCell>
                    <TableCell>{b.batteryLevel}%</TableCell>
                    <TableCell><StatusBadge status={b.status} /></TableCell>
                    <TableCell>{formatDate(b.nextInspection)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inspection & Insurance Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Insurance</TableHead>
                  <TableHead>Accessibility</TableHead>
                  <TableHead>Mileage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buses.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium">{b.number}</TableCell>
                    <TableCell><StatusBadge status={b.insuranceStatus} /></TableCell>
                    <TableCell><StatusBadge status={b.accessibilityEquipmentStatus} /></TableCell>
                    <TableCell>{b.mileage.toLocaleString()} km</TableCell>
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
