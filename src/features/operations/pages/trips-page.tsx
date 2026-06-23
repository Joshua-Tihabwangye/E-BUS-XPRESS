import { useMemo, useState } from "react";
import { Search, Filter } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { StatusBadge } from "@/components/status/status-badge";
import { DataStore } from "@/services/data-store";

export function TripsPage() {
  const trips = useMemo(() => DataStore.trips(), []);
  const [statusFilter, setStatusFilter] = useState("All");
  const [query, setQuery] = useState("");

  const statuses = useMemo(
    () => ["All", ...Array.from(new Set(trips.map((t) => t.status)))],
    [trips]
  );

  const filtered = useMemo(
    () =>
      trips.filter((trip) => {
        const route = DataStore.route(trip.routeId);
        const bus = trip.busId ? DataStore.bus(trip.busId) : undefined;
        const driver = trip.driverId ? DataStore.driver(trip.driverId) : undefined;
        const matchesStatus = statusFilter === "All" || trip.status === statusFilter;
        const q = query.toLowerCase();
        const matchesQuery =
          q === "" ||
          trip.code.toLowerCase().includes(q) ||
          route?.name.toLowerCase().includes(q) ||
          bus?.number.toLowerCase().includes(q) ||
          driver?.name.toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
      }),
    [trips, statusFilter, query]
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Trips" subtitle="Daily trip registry and status">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search trips..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-56 pl-9"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-44 pl-9"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Trip List</CardTitle>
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
                <TableHead>Status</TableHead>
                <TableHead>Passengers</TableHead>
                <TableHead>Delay</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((trip) => {
                const route = DataStore.route(trip.routeId);
                const bus = trip.busId ? DataStore.bus(trip.busId) : undefined;
                const driver = trip.driverId ? DataStore.driver(trip.driverId) : undefined;
                return (
                  <TableRow key={trip.id}>
                    <TableCell className="font-medium">{trip.code}</TableCell>
                    <TableCell>{route?.name ?? trip.routeId}</TableCell>
                    <TableCell>{trip.departureTime}</TableCell>
                    <TableCell>{bus?.number ?? "—"}</TableCell>
                    <TableCell>{driver?.name ?? "—"}</TableCell>
                    <TableCell>{trip.crewIds?.length ?? 0}</TableCell>
                    <TableCell>
                      <StatusBadge status={trip.status} />
                    </TableCell>
                    <TableCell>{trip.passengerLoadEstimate ?? 0}</TableCell>
                    <TableCell>
                      {trip.delayMinutes ? (
                        <span className="text-amber-600 font-medium">{trip.delayMinutes} min</span>
                      ) : (
                        <span className="text-slate-500">On time</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
