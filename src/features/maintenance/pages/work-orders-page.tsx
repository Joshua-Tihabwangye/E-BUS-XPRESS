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
import type { MaintenanceWorkOrder } from "@/types/domain";

export function WorkOrdersPage() {
  const user = useAuthStore((s) => s.user);
  const canManage = user ? hasPermission(user.role, "maintenance.work_orders.manage") : false;
  const canUpdate = user ? hasPermission(user.role, "maintenance.work_orders.update_assigned") : false;
  const [orders, setOrders] = useState<MaintenanceWorkOrder[]>(DataStore.workOrders());

  const updateStatus = (id: string, status: MaintenanceWorkOrder["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div>
      <PageHeader title="Work Orders" subtitle="Maintenance tasks and technician assignments">
        {canManage && <Button>+ Create Work Order</Button>}
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>All Work Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bus</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned</TableHead>
                <TableHead>Created</TableHead>
                {(canManage || canUpdate) && <TableHead>Action</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((w) => (
                <TableRow key={w.id}>
                  <TableCell className="font-medium">{DataStore.bus(w.busId)?.number}</TableCell>
                  <TableCell>{w.title}</TableCell>
                  <TableCell><StatusBadge status={w.priority} /></TableCell>
                  <TableCell><StatusBadge status={w.status} /></TableCell>
                  <TableCell>{w.assignedToId ? "Technician" : "—"}</TableCell>
                  <TableCell>{formatDateTime(w.createdAt)}</TableCell>
                  {(canManage || canUpdate) && (
                    <TableCell>
                      <Select
                        value={w.status}
                        onChange={(e) => updateStatus(w.id, e.target.value as MaintenanceWorkOrder["status"])}
                        className="w-44"
                      >
                        <option value="Reported">Reported</option>
                        <option value="Triaged">Triaged</option>
                        <option value="Assigned">Assigned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Waiting for Parts">Waiting for Parts</option>
                        <option value="Completed">Completed</option>
                        <option value="Verified">Verified</option>
                        <option value="Returned to Service">Returned to Service</option>
                        <option value="Cancelled">Cancelled</option>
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
