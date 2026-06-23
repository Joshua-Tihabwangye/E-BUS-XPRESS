import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DataStore } from "@/services/data-store";
import { FileText, Download } from "lucide-react";

const REPORTS = [
  "Daily operations report",
  "Route performance report",
  "Trip punctuality report",
  "Dispatch performance report",
  "Incident report",
  "Driver/crew attendance report",
  "Accessibility operations report",
  "Depot readiness report",
  "Fleet availability report",
  "Bus utilization report",
  "Bus downtime report",
  "Charging session report",
  "Energy consumption report",
  "Battery health report",
  "Maintenance report",
  "Parts usage report",
  "Revenue report",
  "Route revenue report",
  "Bus revenue report",
  "Refund report",
  "Reconciliation report",
  "Fare performance report",
  "Support ticket report",
  "Passenger satisfaction report",
  "Audit report",
  "Compliance exception report",
  "Executive monthly performance report",
];

export function ReportsPage() {
  const [query, setQuery] = useState("");
  const filtered = REPORTS.filter((r) => r.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <PageHeader title="Reports & Analytics" subtitle="Filter, view, and export reports" />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Input
          placeholder="Search reports..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="max-w-sm"
        />
        <Select className="max-w-xs">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>This month</option>
          <option>Custom range</option>
        </Select>
        <Select className="max-w-xs">
          <option value="">All routes</option>
          {DataStore.routes().map((r) => (
            <option key={r.id} value={r.id}>{r.code}</option>
          ))}
        </Select>
        <Select className="max-w-xs">
          <option value="">All statuses</option>
          <option>Active</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((report) => (
          <Card key={report}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="rounded-md bg-primary-50 p-2 text-primary-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-slate-900">{report}</h3>
                  <p className="mt-1 text-xs text-slate-500">Filterable by date, route, bus, depot, status</p>
                  <Button size="sm" variant="outline" className="mt-3 w-full">
                    <Download className="mr-1 h-3.5 w-3.5" /> Export
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
