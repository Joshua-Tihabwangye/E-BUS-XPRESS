import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDateTime } from "@/lib/date-time";
import type { AuditLog } from "@/types/domain";

const DEMO_AUDIT: AuditLog[] = [
  { id: "a1", action: "Fare updated", actor: "u9", entity: "FareRule", entityId: "f1", details: "Base fare changed from UGX 700 to UGX 800", createdAt: "2026-06-20T10:00:00Z" },
  { id: "a2", action: "Refund approved", actor: "u6", entity: "RefundRequest", entityId: "ref1", details: "Approved refund of UGX 800", createdAt: "2026-06-23T09:30:00Z" },
  { id: "a3", action: "User role changed", actor: "u1", entity: "User", entityId: "u7", details: "Assigned role customer_support_agent", createdAt: "2026-06-22T14:00:00Z" },
  { id: "a4", action: "Bus released", actor: "u5", entity: "Bus", entityId: "b4", details: "Returned to service after maintenance", createdAt: "2026-06-21T16:00:00Z" },
  { id: "a5", action: "Incident closed", actor: "u11", entity: "Incident", entityId: "i2", details: "Investigation complete", createdAt: "2026-06-23T11:00:00Z" },
];

export function AuditPage() {
  const [query, setQuery] = useState("");
  const logs = DEMO_AUDIT.filter(
    (l) =>
      l.action.toLowerCase().includes(query.toLowerCase()) ||
      l.entity.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Audit & Compliance" subtitle="Immutable audit log and compliance exceptions">
        <Button>Export Audit</Button>
      </PageHeader>

      <div className="mb-4 max-w-md">
        <Input
          placeholder="Search audit log..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Audit Log</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Actor</TableHead>
                <TableHead>Entity</TableHead>
                <TableHead>Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((l) => (
                <TableRow key={l.id}>
                  <TableCell>{formatDateTime(l.createdAt)}</TableCell>
                  <TableCell className="font-medium">{l.action}</TableCell>
                  <TableCell>{l.actor}</TableCell>
                  <TableCell>{l.entity} ({l.entityId})</TableCell>
                  <TableCell className="max-w-xs truncate">{l.details}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Compliance Exceptions</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-inside list-disc space-y-2 text-sm text-slate-700">
            <li>Expired driver license: LIC-1003 (James Ouma)</li>
            <li>Insurance expiring: EBX-003</li>
            <li>Accessibility lift needs service: EBX-003</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
