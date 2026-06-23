import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { Wrench, AlertTriangle, Clock, Users } from "lucide-react";

export function MaintenanceDashboardPage() {
  const workOrders = DataStore.workOrders();

  return (
    <div>
      <PageHeader title="Maintenance Dashboard" subtitle="Work orders, faults, and roadworthiness" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Open Work Orders" value={workOrders.filter((w) => w.status !== "Returned to Service" && w.status !== "Cancelled").length} icon={<Wrench className="h-5 w-5" />} />
        <StatCard title="Critical Faults" value={workOrders.filter((w) => w.priority === "Critical").length} icon={<AlertTriangle className="h-5 w-5" />} />
        <StatCard title="Overdue Repairs" value={workOrders.filter((w) => w.priority === "High" && w.status !== "Completed").length} icon={<Clock className="h-5 w-5" />} />
        <StatCard title="Technicians" value={DataStore.crew().filter((c) => c.role === "Attendant").length} icon={<Users className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Work Order Status Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Count</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {["Reported", "Triaged", "Assigned", "In Progress", "Waiting for Parts", "Completed", "Verified", "Returned to Service"].map((status) => (
                  <TableRow key={status}>
                    <TableCell><StatusBadge status={status} /></TableCell>
                    <TableCell className="text-right">{workOrders.filter((w) => w.status === status).length}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Safety-Critical Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Issue</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workOrders
                  .filter((w) => w.priority === "Critical" || w.priority === "High")
                  .map((w) => (
                    <TableRow key={w.id}>
                      <TableCell className="font-medium">{DataStore.bus(w.busId)?.number}</TableCell>
                      <TableCell>{w.title}</TableCell>
                      <TableCell><StatusBadge status={w.priority} /></TableCell>
                      <TableCell><StatusBadge status={w.status} /></TableCell>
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
