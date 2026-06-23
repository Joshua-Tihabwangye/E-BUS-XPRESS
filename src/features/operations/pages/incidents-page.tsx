import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { useAuthStore } from "@/lib/auth/store";
import { hasPermission } from "@/config/permissions";
import { formatDateTime } from "@/lib/date-time";
import type { Incident } from "@/types/domain";

export function IncidentsPage() {
  const user = useAuthStore((s) => s.user);
  const canManage = user ? hasPermission(user.role, "safety.incidents.manage") : false;
  const canCreate = user ? hasPermission(user.role, "safety.incidents.create") : false;
  const [incidents, setIncidents] = useState<Incident[]>(DataStore.incidents());

  const updateStatus = (id: string, status: Incident["status"]) => {
    setIncidents((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  };

  return (
    <div>
      <PageHeader title="Incident Center" subtitle="Safety incidents and investigations">
        {canCreate && <Button>+ Report Incident</Button>}
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Incidents</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Route/Trip/Bus</TableHead>
                <TableHead>Created</TableHead>
                {canManage && <TableHead>Action</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidents.map((i) => (
                <TableRow key={i.id}>
                  <TableCell className="font-medium">{i.type}</TableCell>
                  <TableCell><StatusBadge status={i.severity} /></TableCell>
                  <TableCell><StatusBadge status={i.status} /></TableCell>
                  <TableCell className="text-slate-500">
                    {i.routeId ? DataStore.route(i.routeId)?.code : i.tripId ? DataStore.trip(i.tripId)?.code : DataStore.bus(i.busId ?? "")?.number}
                  </TableCell>
                  <TableCell>{formatDateTime(i.createdAt)}</TableCell>
                  {canManage && (
                    <TableCell>
                      <Select
                        value={i.status}
                        onChange={(e) => updateStatus(i.id, e.target.value as Incident["status"])}
                        className="w-40"
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Escalated">Escalated</option>
                        <option value="Closed">Closed</option>
                      </Select>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
