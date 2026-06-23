import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DataStore } from "@/services/data-store";
import type { TripStatus } from "@/types/domain";

const ALL_STATUSES: TripStatus[] = ["Scheduled", "Ready", "Boarding", "Departed", "Delayed", "Completed", "Cancelled"];

export function TripsPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const trips = DataStore.trips().filter((t) => {
    const matchesQuery = t.code.toLowerCase().includes(query.toLowerCase()) ||
      DataStore.route(t.routeId)?.code.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter ? t.status === statusFilter : true;
    return matchesQuery && matchesStatus;
  });

  return (
    <div>
      <PageHeader title="Trips" subtitle="Daily trip execution and status" />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Search trips..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-sm"
        />
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="max-w-xs"
        >
          <option value="">All statuses</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Trip List</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Departure</TableHead>
                <TableHead>Bus</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Crew</TableHead>
                <TableHead>Load</TableHead>
                <TableHead>Delay</TableHead>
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
                  <TableCell>{DataStore.driver(t.driverId ?? "")?.name ?? "—"}</TableCell>
                  <TableCell>{t.crewIds?.length ?? 0}</TableCell>
                  <TableCell>{t.passengerLoadEstimate ?? "—"}</TableCell>
                  <TableCell>{t.delayMinutes ? `${t.delayMinutes} min` : "—"}</TableCell>
                  <TableCell><StatusBadge status={t.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
