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
import type { SupportTicket } from "@/types/domain";

export function PassengerCarePage() {
  const user = useAuthStore((s) => s.user);
  const canManage = user ? hasPermission(user.role, "passenger.support.manage") : false;
  const [tickets, setTickets] = useState<SupportTicket[]>(DataStore.supportTickets());

  const updateStatus = (id: string, status: SupportTicket["status"]) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  return (
    <div>
      <PageHeader title="Passenger Care" subtitle="Support tickets, lost & found, and feedback">
        {canManage && <Button>+ New Ticket</Button>}
      </PageHeader>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Open Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">
              {tickets.filter((t) => t.status === "Open" || t.status === "In Progress").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Urgent Tickets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">
              {tickets.filter((t) => t.priority === "Urgent").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Resolved Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-emerald-600">
              {tickets.filter((t) => t.status === "Resolved").length}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Support Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Passenger</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                {canManage && <TableHead>Action</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {tickets.map((t) => (
                <TableRow key={t.id}>
                  <TableCell>{t.category}</TableCell>
                  <TableCell className="font-medium">{t.subject}</TableCell>
                  <TableCell>{t.passengerName}</TableCell>
                  <TableCell><StatusBadge status={t.priority} /></TableCell>
                  <TableCell><StatusBadge status={t.status} /></TableCell>
                  <TableCell>{formatDateTime(t.createdAt)}</TableCell>
                  {canManage && (
                    <TableCell>
                      <Select
                        value={t.status}
                        onChange={(e) => updateStatus(t.id, e.target.value as SupportTicket["status"])}
                        className="w-36"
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

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Lost & Found</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-500">No lost items recorded today. Use the search to lookup historical records.</p>
        </CardContent>
      </Card>
    </div>
  );
}
