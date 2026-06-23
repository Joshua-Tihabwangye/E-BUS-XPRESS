import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Button } from "@/components/ui/button";
import { DataStore } from "@/services/data-store";
import { useAuthStore } from "@/lib/auth/store";
import { hasPermission } from "@/config/permissions";
import { Bus, User, Users, BatteryMedium, Accessibility, AlertTriangle } from "lucide-react";

export function DispatchBoardPage() {
  const user = useAuthStore((s) => s.user);
  const canManage = user ? hasPermission(user.role, "operations.dispatch.manage") : false;
  const trips = DataStore.trips();

  const columns: { status: string; title: string }[] = [
    { status: "Scheduled", title: "Scheduled" },
    { status: "Ready", title: "Ready" },
    { status: "Boarding", title: "Boarding" },
    { status: "Departed", title: "Departed" },
    { status: "Active", title: "Active" },
    { status: "Delayed", title: "Delayed" },
    { status: "Completed", title: "Completed" },
    { status: "Cancelled", title: "Cancelled" },
  ];

  return (
    <div>
      <PageHeader title="Dispatch Board" subtitle="Assign buses, drivers, and crew to trips">
        {canManage && <Button>+ New Manual Trip</Button>}
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((col) => {
          const colTrips = trips.filter((t) => t.status === col.status || (col.status === "Active" && t.status === "Departed"));
          return (
            <Card key={col.status} className="min-h-[300px]">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-semibold">{col.title}</CardTitle>
                <span className="rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-800">
                  {colTrips.length}
                </span>
              </CardHeader>
              <CardContent className="space-y-3">
                {colTrips.map((trip) => {
                  const route = DataStore.route(trip.routeId);
                  const bus = DataStore.bus(trip.busId ?? "");
                  const driver = DataStore.driver(trip.driverId ?? "");
                  return (
                    <div key={trip.id} className="rounded-md border border-primary-100 bg-white p-3 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900">{trip.code}</span>
                        <StatusBadge status={trip.status} />
                      </div>
                      <div className="mt-1 text-xs text-slate-500">{route?.code} · {trip.departureTime}</div>
                      <div className="mt-2 space-y-1 text-xs">
                        <div className="flex items-center gap-1.5">
                          <Bus className="h-3.5 w-3.5 text-slate-400" />
                          {bus ? `${bus.number} (${bus.batteryLevel}%)` : "Unassigned"}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          {driver?.name ?? "Unassigned"}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-slate-400" />
                          Crew: {trip.crewIds?.length ?? 0}
                        </div>
                        {trip.accessibilityRequests ? (
                          <div className="flex items-center gap-1.5 text-primary-700">
                            <Accessibility className="h-3.5 w-3.5" />
                            {trip.accessibilityRequests} assistance req.
                          </div>
                        ) : null}
                        {trip.delayMinutes ? (
                          <div className="flex items-center gap-1.5 text-amber-600">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            {trip.delayMinutes} min delay
                          </div>
                        ) : null}
                      </div>
                      {canManage && trip.status === "Scheduled" && (
                        <Button size="sm" variant="outline" className="mt-3 w-full">
                          Assign
                        </Button>
                      )}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 rounded-md bg-amber-50 p-4 text-sm text-amber-800">
        <div className="flex items-center gap-2 font-semibold">
          <AlertTriangle className="h-4 w-4" />
          Dispatch Eligibility Rules
        </div>
        <ul className="mt-2 list-inside list-disc space-y-1">
          <li>Bus must be available, roadworthy, and have sufficient battery for the route.</li>
          <li>Driver license must be valid, checked in, and within shift hour limits.</li>
          <li>Accessibility requests require a bus with working ramp/lift and priority seating.</li>
        </ul>
      </div>
    </div>
  );
}
