import { useMemo, useState } from "react";
import { MapPin, Route } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DataStore } from "@/services/data-store";
import { formatUGX } from "@/lib/money";

export function RoutesPage() {
  const routes = useMemo(() => DataStore.routes(), []);
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      routes.filter(
        (r) =>
          r.name.toLowerCase().includes(query.toLowerCase()) ||
          r.code.toLowerCase().includes(query.toLowerCase())
      ),
    [routes, query]
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Routes & Stops" subtitle="Route network and stop accessibility">
        <Input
          placeholder="Search routes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-64"
        />
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Route className="h-5 w-5 text-primary-600" />
            Routes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Operating Hours</TableHead>
                <TableHead>Fare</TableHead>
                <TableHead>Stops</TableHead>
                <TableHead>Accessibility</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((route) => {
                const accessibleCount = route.stops.filter((s) => s.accessible).length;
                const allAccessible = accessibleCount === route.stops.length;
                return (
                  <TableRow key={route.id}>
                    <TableCell className="font-medium">{route.code}</TableCell>
                    <TableCell>{route.name}</TableCell>
                    <TableCell>{route.operatingHours}</TableCell>
                    <TableCell>
                      {formatUGX(route.fareFrom)}
                      {route.fareMax ? ` - ${formatUGX(route.fareMax)}` : ""}
                    </TableCell>
                    <TableCell>{route.stops.length}</TableCell>
                    <TableCell>
                      <Badge variant={allAccessible ? "success" : "warning"}>
                        {accessibleCount}/{route.stops.length} accessible
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((route) => (
          <Card key={route.id}>
            <CardHeader>
              <CardTitle className="text-base">
                {route.code} — Stops
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {route.stops.map((stop) => (
                  <li key={stop.id} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-700">
                      <MapPin className="h-4 w-4 text-primary-500" />
                      {stop.name}
                    </span>
                    <Badge variant={stop.accessible ? "success" : "neutral"}>
                      {stop.accessible ? "Accessible" : "Not accessible"}
                    </Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
