import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { useAuthStore } from "@/lib/auth/store";
import { hasPermission } from "@/config/permissions";
import { formatUGX } from "@/lib/money";
import { formatDateTime } from "@/lib/date-time";
import type { RefundRequest } from "@/types/domain";

export function RefundsPage() {
  const user = useAuthStore((s) => s.user);
  const canApprove = user ? hasPermission(user.role, "finance.refunds.approve") : false;
  const [refunds, setRefunds] = useState<RefundRequest[]>(DataStore.refunds());

  const updateStatus = (id: string, status: RefundRequest["status"]) => {
    setRefunds((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status, approvedBy: status !== "Pending" ? user?.id : undefined } : r))
    );
  };

  return (
    <div>
      <PageHeader title="Refund Requests" subtitle="Review and approve passenger refunds" />

      <Card>
        <CardHeader>
          <CardTitle>Refund Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Transaction</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Requested</TableHead>
                {canApprove && <TableHead>Action</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {refunds.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{r.id}</TableCell>
                  <TableCell>{DataStore.transactions().find((t) => t.id === r.transactionId)?.reference}</TableCell>
                  <TableCell>{formatUGX(r.amount)}</TableCell>
                  <TableCell>{r.reason}</TableCell>
                  <TableCell><StatusBadge status={r.status} /></TableCell>
                  <TableCell>{formatDateTime(r.createdAt)}</TableCell>
                  {canApprove && r.status === "Pending" && (
                    <TableCell className="flex gap-2">
                      <Button size="sm" onClick={() => updateStatus(r.id, "Approved")}>Approve</Button>
                      <Button size="sm" variant="outline" onClick={() => updateStatus(r.id, "Rejected")}>Reject</Button>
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
