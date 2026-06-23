import { useMemo } from "react";
import { Building2, Bus, MapPin, Navigation } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataStore } from "@/services/data-store";
import { cn } from "@/lib/formatters";

type MarkerType = "depot" | "bus" | "stop";

interface Marker {
  id: string;
  type: MarkerType;
  label: string;
  top: number;
  left: number;
}

export function LiveMapPage() {
  const depots = useMemo(() => DataStore.depots(), []);
  const activeBuses = useMemo(
    () => DataStore.buses().filter((b) => b.status === "Active" || b.status === "Departed"),
    []
  );
  const stops = useMemo(() => DataStore.routes().flatMap((r) => r.stops.map((s) => ({ ...s, routeCode: r.code }))), []);

  const markers = useMemo<Marker[]>(() => {
    const lats = [...depots, ...stops].map((d) => d.latitude);
    const lngs = [...depots, ...stops].map((d) => d.longitude);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    const toTop = (lat: number) => {
      const range = maxLat - minLat || 1;
      return 100 - ((lat - minLat) / range) * 90 - 5;
    };
    const toLeft = (lng: number) => {
      const range = maxLng - minLng || 1;
      return ((lng - minLng) / range) * 90 + 5;
    };

    const list: Marker[] = [];
    depots.forEach((d) =>
      list.push({ id: `depot-${d.id}`, type: "depot", label: d.name, top: toTop(d.latitude), left: toLeft(d.longitude) })
    );
    stops.forEach((s, idx) =>
      list.push({
        id: `stop-${s.id}-${idx}`,
        type: "stop",
        label: s.name,
        top: toTop(s.latitude),
        left: toLeft(s.longitude),
      })
    );
    activeBuses.forEach((b, idx) => {
      const depot = depots.find((d) => d.id === b.depotId) ?? depots[0];
      const offset = ((idx + 1) * 7) % 30;
      list.push({
        id: `bus-${b.id}`,
        type: "bus",
        label: b.number,
        top: toTop(depot.latitude) + offset,
        left: toLeft(depot.longitude) + offset,
      });
    });
    return list;
  }, [depots, activeBuses, stops]);

  return (
    <div className="space-y-6">
      <PageHeader title="Live Map" subtitle="Service overview and asset positions" />

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="relative h-[28rem] w-full bg-primary-50">
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #bbf7d0 1px, transparent 1px), linear-gradient(to bottom, #bbf7d0 1px, transparent 1px)",
                backgroundSize: "2rem 2rem",
              }}
            />
            {markers.map((m) => (
              <div
                key={m.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                style={{ top: `${m.top}%`, left: `${m.left}%` }}
              >
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border-2 shadow-sm",
                    m.type === "depot" && "border-primary-700 bg-primary-600 text-white",
                    m.type === "bus" && "border-amber-400 bg-amber-100 text-amber-700",
                    m.type === "stop" && "border-primary-400 bg-white text-primary-600"
                  )}
                >
                  {m.type === "depot" && <Building2 className="h-4 w-4" />}
                  {m.type === "bus" && <Bus className="h-4 w-4" />}
                  {m.type === "stop" && <MapPin className="h-4 w-4" />}
                </div>
                <span className="mt-1 whitespace-nowrap rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-medium text-slate-700 shadow-sm">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary-600" /> Depots
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{depots.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Bus className="h-4 w-4 text-amber-600" /> Active Buses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{activeBuses.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary-600" /> Stops
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{stops.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-slate-600 flex items-center gap-2">
              <Navigation className="h-4 w-4 text-primary-600" /> Routes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{DataStore.routes().length}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
