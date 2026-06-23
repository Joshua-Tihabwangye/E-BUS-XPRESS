import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatDate } from "@/lib/date-time";

export function PeoplePage() {
  const [tab, setTab] = useState<"drivers" | "crew">("drivers");
  const drivers = DataStore.drivers();
  const crew = DataStore.crew();

  return (
    <div>
      <PageHeader title="People" subtitle="Staff, drivers, and crew management" />

      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setTab("drivers")}
          className={`rounded-md px-4 py-2 text-sm font-medium ${tab === "drivers" ? "bg-primary-600 text-white" : "bg-white text-slate-600 hover:bg-primary-50"}`}
        >
          Drivers
        </button>
        <button
          onClick={() => setTab("crew")}
          className={`rounded-md px-4 py-2 text-sm font-medium ${tab === "crew" ? "bg-primary-600 text-white" : "bg-white text-slate-600 hover:bg-primary-50"}`}
        >
          Crew
        </button>
      </div>

      {tab === "drivers" ? (
        <Card>
          <CardHeader>
            <CardTitle>Drivers</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>License</TableHead>
                  <TableHead>License Expiry</TableHead>
                  <TableHead>Medical</TableHead>
                  <TableHead>Checked In</TableHead>
                  <TableHead>Shift Hours</TableHead>
                  <TableHead>Route Clearance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {drivers.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="font-medium">{d.name}</TableCell>
                    <TableCell>{d.licenseNumber}</TableCell>
                    <TableCell>{formatDate(d.licenseExpiry)}</TableCell>
                    <TableCell>{formatDate(d.medicalClearance)}</TableCell>
                    <TableCell><StatusBadge status={d.checkedIn ? "Active" : "Unavailable"} /></TableCell>
                    <TableCell>{d.shiftHoursToday}h</TableCell>
                    <TableCell>{d.routeClearance.join(", ")}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Crew</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Checked In</TableHead>
                  <TableHead>Shift Hours</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {crew.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.name}</TableCell>
                    <TableCell>{c.role}</TableCell>
                    <TableCell><StatusBadge status={c.checkedIn ? "Active" : "Unavailable"} /></TableCell>
                    <TableCell>{c.shiftHoursToday}h</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
