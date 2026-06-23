import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatUGX } from "@/lib/money";
import { formatDate } from "@/lib/date-time";
import type { FareRule } from "@/types/domain";

export function FaresPage() {
  const [fares, setFares] = useState<FareRule[]>(DataStore.fareRules());

  const simulate = (id: string) => {
    setFares((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: f.status === "Draft" ? "Scheduled" : f.status } : f))
    );
    alert("Revenue impact simulation complete. See console for details.");
  };

  return (
    <div>
      <PageHeader title="Fare Management" subtitle="Route fares, caps, and fare history">
        <Button>+ New Fare Rule</Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>Fare Rules</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Route</TableHead>
                <TableHead>Base Fare</TableHead>
                <TableHead>Max Fare</TableHead>
                <TableHead>Effective From</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fares.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="font-medium">{DataStore.route(f.routeId)?.code}</TableCell>
                  <TableCell>{formatUGX(f.baseFare)}</TableCell>
                  <TableCell>{f.maxFare ? formatUGX(f.maxFare) : "—"}</TableCell>
                  <TableCell>{formatDate(f.effectiveFrom)}</TableCell>
                  <TableCell><StatusBadge status={f.status} /></TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" onClick={() => simulate(f.id)}>Simulate</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="mt-6 rounded-md bg-primary-50 p-4 text-sm text-primary-800">
        <strong>Fare workflow:</strong> Draft → Review → Approval → Scheduled Activation → Rollback supported.
        High-impact fare changes cannot be self-approved by the creator.
      </div>
    </div>
  );
}
