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
import type { PassengerAssistanceRequest } from "@/types/domain";

export function AccessibilityRequestsPage() {
  const user = useAuthStore((s) => s.user);
  const canManage = user ? hasPermission(user.role, "accessibility.requests.manage") : false;
  const [requests, setRequests] = useState<PassengerAssistanceRequest[]>(DataStore.assistanceRequests());

  const updateStatus = (id: string, status: PassengerAssistanceRequest["status"]) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div>
      <PageHeader title="Accessibility Requests" subtitle="Manage passenger assistance requests">
        {canManage && <Button>+ New Request</Button>}
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Assistance Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Passenger</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Trip</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                {canManage && <TableHead>Action</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.category}</TableCell>
                  <TableCell className="font-medium">{r.passengerName}</TableCell>
                  <TableCell>{DataStore.route(r.routeId ?? "")?.code}</TableCell>
                  <TableCell>{DataStore.trip(r.tripId ?? "")?.code}</TableCell>
                  <TableCell><StatusBadge status={r.status} /></TableCell>
                  <TableCell>{formatDateTime(r.createdAt)}</TableCell>
                  {canManage && (
                    <TableCell>
                      <Select
                        value={r.status}
                        onChange={(e) => updateStatus(r.id, e.target.value as PassengerAssistanceRequest["status"])}
                        className="w-36"
                      >
                        <option value="Requested">Requested</option>
                        <option value="Assigned">Assigned</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Completed">Completed</option>
                        <option value="Missed">Missed</option>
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
