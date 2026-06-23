import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatDate } from "@/lib/date-time";

export function BusesPage() {
  const [query, setQuery] = useState("");
  const buses = DataStore.buses().filter(
    (b) =>
      b.number.toLowerCase().includes(query.toLowerCase()) ||
      b.registration.toLowerCase().includes(query.toLowerCase()) ||
      b.manufacturer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Bus Registry" subtitle="Fleet profiles and compliance status" />

      <div className="mb-4 max-w-md">
        <Input
          placeholder="Search buses..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Buses</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Number</TableHead>
                <TableHead>Registration</TableHead>
                <TableHead>Model</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Wheelchair</TableHead>
                <TableHead>Battery</TableHead>
                <TableHead>Battery Health</TableHead>
                <TableHead>Depot</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Next Inspection</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {buses.map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.number}</TableCell>
                  <TableCell>{b.registration}</TableCell>
                  <TableCell>{b.manufacturer} {b.model}</TableCell>
                  <TableCell>{b.seatingCapacity} / {b.standingCapacity}</TableCell>
                  <TableCell>{b.wheelchairCapacity}</TableCell>
                  <TableCell>{b.batteryLevel}%</TableCell>
                  <TableCell>{b.batteryHealth}%</TableCell>
                  <TableCell>{DataStore.depots().find((d) => d.id === b.depotId)?.name}</TableCell>
                  <TableCell><StatusBadge status={b.status} /></TableCell>
                  <TableCell>{formatDate(b.nextInspection)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
