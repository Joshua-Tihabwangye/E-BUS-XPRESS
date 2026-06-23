import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { DataStore } from "@/services/data-store";
import { formatUGX } from "@/lib/money";
import { MapPin, Accessibility } from "lucide-react";

export function RoutesPage() {
  const [query, setQuery] = useState("");
  const routes = DataStore.routes().filter(
    (r) =>
      r.code.toLowerCase().includes(query.toLowerCase()) ||
      r.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Routes & Stops" subtitle="Manage routes, stops, and service corridors" />

      <div className="mb-4 max-w-md">
        <Input
          placeholder="Search routes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid gap-4">
        {routes.map((route) => (
          <Card key={route.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  <span className="text-primary-700">{route.code}</span> — {route.name}
                </CardTitle>
                <Badge variant={route.active ? "success" : "neutral"}>{route.active ? "Active" : "Inactive"}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4 grid gap-4 sm:grid-cols-4 text-sm">
                <div>
                  <span className="text-slate-500">Operating Hours</span>
                  <div className="font-medium">{route.operatingHours}</div>
                </div>
                <div>
                  <span className="text-slate-500">Fare From</span>
                  <div className="font-medium">{formatUGX(route.fareFrom)}</div>
                </div>
                {route.fareMax && (
                  <div>
                    <span className="text-slate-500">Max Fare</span>
                    <div className="font-medium">{formatUGX(route.fareMax)}</div>
                  </div>
                )}
                <div>
                  <span className="text-slate-500">Stops</span>
                  <div className="font-medium">{route.stops.length}</div>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Stop</TableHead>
                    <TableHead>Demand</TableHead>
                    <TableHead>Avg Wait</TableHead>
                    <TableHead>Accessible</TableHead>
                    <TableHead>Alerts</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {route.stops.map((stop) => (
                    <TableRow key={stop.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-primary-500" />
                          {stop.name}
                        </div>
                      </TableCell>
                      <TableCell>{stop.demand}</TableCell>
                      <TableCell>{stop.avgWaitTimeMin} min</TableCell>
                      <TableCell>
                        {stop.accessible ? (
                          <div className="flex items-center gap-1 text-emerald-700">
                            <Accessibility className="h-4 w-4" />
                            Yes
                          </div>
                        ) : (
                          <Badge variant="warning">No</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {stop.activeAlerts.length ? (
                          <div className="space-y-1">
                            {stop.activeAlerts.map((a, idx) => (
                              <Badge key={idx} variant="warning">{a}</Badge>
                            ))}
                          </div>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
