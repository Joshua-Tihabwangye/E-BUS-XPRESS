import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2 } from "lucide-react";
import { useBuses } from "@/services/api/hooks/useBuses";

export function BusesPage() {
  const [query, setQuery] = useState("");
  const { data, isLoading, error } = useBuses({
    search: query,
    limit: 50,
  });

  const buses = data?.data ?? [];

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

      {error && (
        <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
          Failed to load buses: {error.message}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Buses</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Registration</TableHead>
                  <TableHead>Capacity</TableHead>
                  <TableHead>Accessibility</TableHead>
                  <TableHead>Depot</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {buses.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium">{b.registration}</TableCell>
                    <TableCell>{b.capacity}</TableCell>
                    <TableCell>{b.accessibilityFeatures?.join(", ") || "—"}</TableCell>
                    <TableCell>{b.depot?.name ?? "—"}</TableCell>
                    <TableCell><StatusBadge status={b.status} /></TableCell>
                  </TableRow>
                ))}
                {buses.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-8 text-center text-slate-500">
                      No buses found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
