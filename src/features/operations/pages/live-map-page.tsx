import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataStore } from "@/services/data-store";
import { Bus, MapPin, Warehouse, AlertCircle, Accessibility } from "lucide-react";

export function LiveMapPage() {
  const buses = DataStore.buses();
  const depots = DataStore.depots();
  const routes = DataStore.routes();
  const incidents = DataStore.incidents();

  return (
    <div>
      <PageHeader title="Live Operations Map" subtitle="Near-realtime view of buses, depots, and incidents" />

      <div className="grid gap-4 lg:grid-cols-4">
        <Card className="lg:col-span-3">
          <CardContent className="p-0">
            <div className="relative h-[500px] overflow-hidden rounded-lg bg-gradient-to-br from-primary-50 to-white">
              <div className="absolute inset-0 grid grid-cols-12 grid-rows-6">
                {Array.from({ length: 72 }).map((_, i) => (
                  <div key={i} className="border border-primary-100/40" />
                ))}
              </div>

              {depots.map((depot, idx) => (
                <div
                  key={depot.id}
                  className="absolute flex flex-col items-center"
                  style={{ top: `${20 + idx * 30}%`, left: `${15 + idx * 25}%` }}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white shadow-md">
                    <Warehouse className="h-5 w-5" />
                  </div>
                  <div className="mt-1 rounded-md bg-white px-2 py-1 text-xs font-medium shadow-sm">
                    {depot.name}
                  </div>
                </div>
              ))}

              {routes.flatMap((r) => r.stops).slice(0, 10).map((stop, idx) => (
                <div
                  key={stop.id}
                  className="absolute flex flex-col items-center"
                  style={{ top: `${30 + (idx % 5) * 12}%`, left: `${20 + idx * 7}%` }}
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-primary-600 shadow-sm border border-primary-200">
                    <MapPin className="h-3 w-3" />
                  </div>
                  <div className="mt-1 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] shadow-sm">
                    {stop.name}
                  </div>
                </div>
              ))}

              {buses.map((bus, idx) => (
                <div
                  key={bus.id}
                  className="absolute flex flex-col items-center"
                  style={{ top: `${25 + (idx % 4) * 15}%`, left: `${50 + idx * 8}%` }}
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-white shadow-md ${bus.status === "Active" ? "bg-emerald-500" : bus.status === "Charging" ? "bg-sky-500" : "bg-slate-400"}`}>
                    <Bus className="h-4 w-4" />
                  </div>
                  <div className="mt-1 rounded-md bg-white px-1.5 py-0.5 text-[10px] font-medium shadow-sm">
                    {bus.number}
                  </div>
                </div>
              ))}

              {incidents.filter((i) => i.status !== "Closed").map((inc, idx) => (
                <div
                  key={inc.id}
                  className="absolute flex flex-col items-center"
                  style={{ top: `${60 + idx * 8}%`, left: `${10 + idx * 12}%` }}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow-md animate-pulse">
                    <AlertCircle className="h-4 w-4" />
                  </div>
                  <div className="mt-1 rounded-md bg-white px-1.5 py-0.5 text-[10px] text-red-700 shadow-sm">
                    {inc.type}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2"><Warehouse className="h-4 w-4 text-primary-600" /> Depot</div>
              <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-600" /> Stop</div>
              <div className="flex items-center gap-2"><Bus className="h-4 w-4 text-emerald-500" /> Active bus</div>
              <div className="flex items-center gap-2"><Bus className="h-4 w-4 text-sky-500" /> Charging bus</div>
              <div className="flex items-center gap-2"><AlertCircle className="h-4 w-4 text-red-500" /> Incident</div>
              <div className="flex items-center gap-2"><Accessibility className="h-4 w-4 text-primary-600" /> Assistance point</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Buses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {buses.filter((b) => b.status === "Active").map((b) => (
                <div key={b.id} className="flex items-center justify-between rounded-md border border-primary-100 p-2 text-sm">
                  <div className="font-medium">{b.number}</div>
                  <Badge variant={b.batteryLevel < 30 ? "warning" : "success"}>{b.batteryLevel}%</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
