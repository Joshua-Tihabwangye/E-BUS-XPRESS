import { useMemo, useState } from "react";
import { AlertTriangle, Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status/status-badge";
import { DataStore } from "@/services/data-store";
import { useAuthStore } from "@/lib/auth/store";
import { hasPermission } from "@/config/permissions";
import { formatDateTime } from "@/lib/date-time";
import type { Incident } from "@/types/domain";

const incidentTypes = [
  "Road accident",
  "Bus breakdown",
  "Passenger injury",
  "Driver misconduct",
  "Crew misconduct",
  "Harassment complaint",
  "Accessibility failure",
  "Medical emergency",
  "Security issue",
  "Overcrowding safety risk",
  "Vehicle fire/smoke",
  "Charging safety issue",
  "Route hazard",
];

const severityVariant: Record<string, "danger" | "warning" | "info" | "neutral"> = {
  Critical: "danger",
  High: "warning",
  Medium: "info",
  Low: "neutral",
};

export function IncidentsPage() {
  const { user } = useAuthStore();
  const canManage = user ? hasPermission(user.role, "safety.incidents.manage") : false;
  const canCreate = user ? hasPermission(user.role, "safety.incidents.create") : false;

  const seed = useMemo(() => DataStore.incidents(), []);
  const [incidents, setIncidents] = useState<Incident[]>(seed);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    type: incidentTypes[0],
    severity: "Medium" as Incident["severity"],
    description: "",
    routeId: "",
    tripId: "",
    busId: "",
  });

  const statuses = useMemo(
    () => ["All", ...Array.from(new Set(incidents.map((i) => i.status)))],
    [incidents]
  );

  const filtered = useMemo(
    () =>
      incidents.filter((incident) => {
        const matchesStatus = filter === "All" || incident.status === filter;
        const q = query.toLowerCase();
        const matchesQuery =
          q === "" ||
          incident.type.toLowerCase().includes(q) ||
          incident.description.toLowerCase().includes(q) ||
          incident.severity.toLowerCase().includes(q);
        return matchesStatus && matchesQuery;
      }),
    [incidents, filter, query]
  );

  const updateStatus = (id: string, status: Incident["status"]) => {
    setIncidents((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, status, closedAt: status === "Closed" ? new Date().toISOString() : i.closedAt }
          : i
      )
    );
  };

  const createIncident = () => {
    if (!form.description) return;
    const newIncident: Incident = {
      id: `i-${Date.now()}`,
      type: form.type,
      severity: form.severity,
      status: "Open",
      description: form.description,
      routeId: form.routeId || undefined,
      tripId: form.tripId || undefined,
      busId: form.busId || undefined,
      createdAt: new Date().toISOString(),
    };
    setIncidents((prev) => [newIncident, ...prev]);
    setForm({ type: incidentTypes[0], severity: "Medium", description: "", routeId: "", tripId: "", busId: "" });
    setShowForm(false);
  };

  const linkedLabel = (incident: Incident) => {
    const parts: string[] = [];
    if (incident.routeId) parts.push(DataStore.route(incident.routeId)?.code ?? incident.routeId);
    if (incident.tripId) parts.push(DataStore.trip(incident.tripId)?.code ?? incident.tripId);
    if (incident.busId) parts.push(DataStore.bus(incident.busId)?.number ?? incident.busId);
    return parts.length ? parts.join(" • ") : "—";
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Incidents" subtitle="Safety incidents and response tracking">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search incidents..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-56 pl-9"
            />
          </div>
          {canCreate && (
            <Button onClick={() => setShowForm((s) => !s)} size="sm">
              <Plus className="mr-1 h-4 w-4" />
              Create Incident
            </Button>
          )}
        </div>
      </PageHeader>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-primary-600" />
              New Incident
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-4">
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {incidentTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
            <Select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value as Incident["severity"] })}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </Select>
            <Input placeholder="Route ID (optional)" value={form.routeId} onChange={(e) => setForm({ ...form, routeId: e.target.value })} />
            <Input placeholder="Bus ID (optional)" value={form.busId} onChange={(e) => setForm({ ...form, busId: e.target.value })} />
            <Input placeholder="Trip ID (optional)" value={form.tripId} onChange={(e) => setForm({ ...form, tripId: e.target.value })} />
            <Input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="md:col-span-3" />
            <Button onClick={createIncident} className="md:col-span-4 w-full md:w-auto">
              Save Incident
            </Button>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-base">Incident Log</CardTitle>
            <Select value={filter} onChange={(e) => setFilter(e.target.value)} className="w-44">
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Route / Trip / Bus</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Description</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell className="font-medium">{incident.type}</TableCell>
                  <TableCell>
                    <Badge variant={severityVariant[incident.severity] ?? "neutral"}>{incident.severity}</Badge>
                  </TableCell>
                  <TableCell>
                    {canManage ? (
                      <Select
                        value={incident.status}
                        onChange={(e) => updateStatus(incident.id, e.target.value as Incident["status"])}
                        className="w-36"
                      >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                        <option value="Escalated">Escalated</option>
                        <option value="Closed">Closed</option>
                      </Select>
                    ) : (
                      <StatusBadge status={incident.status} />
                    )}
                  </TableCell>
                  <TableCell>{linkedLabel(incident)}</TableCell>
                  <TableCell>{formatDateTime(incident.createdAt)}</TableCell>
                  <TableCell className="max-w-xs truncate">{incident.description}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
