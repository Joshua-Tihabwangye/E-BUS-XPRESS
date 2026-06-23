import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { CheckCircle2, XCircle } from "lucide-react";

const READINESS_ITEMS = [
  "Bus parked correctly",
  "Bus cleaned",
  "Bus charged",
  "Bus inspected",
  "Driver assigned",
  "Crew assigned",
  "Route board ready",
  "Accessibility equipment working",
  "Emergency equipment available",
];

export function DepotsPage() {
  const depots = DataStore.depots();
  const buses = DataStore.buses();

  return (
    <div>
      <PageHeader title="Depot Readiness" subtitle="Physical depot status and bus readiness" />

      <div className="grid gap-4">
        {depots.map((depot) => {
          const depotBuses = buses.filter((b) => b.depotId === depot.id);
          const ready = depotBuses.filter((b) => b.status === "Available" && b.batteryLevel > 50).length;
          return (
            <Card key={depot.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{depot.name}</CardTitle>
                  <Badge variant="success">{ready} / {depotBuses.length} ready</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4 grid gap-4 sm:grid-cols-3 text-sm">
                  <div><span className="text-slate-500">Location</span><div className="font-medium">{depot.location}</div></div>
                  <div><span className="text-slate-500">Capacity</span><div className="font-medium">{depot.capacity}</div></div>
                  <div><span className="text-slate-500">Buses at Depot</span><div className="font-medium">{depotBuses.length}</div></div>
                </div>

                <div className="mb-4">
                  <h4 className="mb-2 text-sm font-semibold text-slate-700">Readiness Checklist</h4>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {READINESS_ITEMS.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 rounded-md border border-primary-100 bg-primary-50/30 px-3 py-2 text-sm">
                        {idx % 4 === 0 ? <XCircle className="h-4 w-4 text-amber-500" /> : <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Bus</TableHead>
                      <TableHead>Battery</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Maintenance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {depotBuses.map((b) => (
                      <TableRow key={b.id}>
                        <TableCell className="font-medium">{b.number}</TableCell>
                        <TableCell>{b.batteryLevel}%</TableCell>
                        <TableCell>{b.status}</TableCell>
                        <TableCell>{b.maintenanceStatus}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
