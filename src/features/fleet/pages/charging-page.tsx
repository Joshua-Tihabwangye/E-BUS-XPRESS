import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatDateTime } from "@/lib/date-time";
import { Zap, BatteryWarning, BatteryCharging } from "lucide-react";

export function ChargingPage() {
  const sessions = DataStore.chargingSessions();
  const stations = DataStore.chargingStations();
  const buses = DataStore.buses();

  const energyToday = sessions
    .filter((s) => s.status === "Completed" || s.status === "Charging")
    .reduce((sum, s) => sum + s.energyKwh, 0);

  return (
    <div>
      <PageHeader title="Charging & Energy" subtitle="Charger status, sessions, and battery health" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Buses Charging" value={sessions.filter((s) => s.status === "Charging").length} icon={<BatteryCharging className="h-5 w-5" />} />
        <StatCard title="Energy Today" value={`${energyToday} kWh`} icon={<Zap className="h-5 w-5" />} />
        <StatCard title="Chargers Online" value={stations.filter((s) => s.status === "Online").length} icon={<Zap className="h-5 w-5" />} />
        <StatCard title="Low Battery Buses" value={buses.filter((b) => b.batteryLevel < 40).length} icon={<BatteryWarning className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Charging Stations</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Depot</TableHead>
                  <TableHead>Power</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stations.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.name}</TableCell>
                    <TableCell>{DataStore.depots().find((d) => d.id === s.depotId)?.name}</TableCell>
                    <TableCell>{s.powerKw} kW</TableCell>
                    <TableCell><StatusBadge status={s.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Charging Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Station</TableHead>
                  <TableHead>Start</TableHead>
                  <TableHead>Energy</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sessions.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{DataStore.bus(s.busId)?.number}</TableCell>
                    <TableCell>{stations.find((st) => st.id === s.stationId)?.name}</TableCell>
                    <TableCell>{formatDateTime(s.startTime)}</TableCell>
                    <TableCell>{s.energyKwh} kWh</TableCell>
                    <TableCell><StatusBadge status={s.status} /></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Battery Health Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Battery Level</TableHead>
                  <TableHead>Battery Health (SOH)</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buses
                  .filter((b) => b.batteryLevel < 50 || b.batteryHealth < 90)
                  .map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="font-medium">{b.number}</TableCell>
                      <TableCell>{b.batteryLevel}%</TableCell>
                      <TableCell>{b.batteryHealth}%</TableCell>
                      <TableCell>
                        {b.batteryLevel < 30 ? (
                          <StatusBadge status="Critical" />
                        ) : (
                          <StatusBadge status="Warning" />
                        )}
                      </TableCell>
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
