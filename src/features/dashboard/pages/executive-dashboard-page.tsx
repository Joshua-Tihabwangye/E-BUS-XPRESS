import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataStore } from "@/services/data-store";
import { formatUGX } from "@/lib/money";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";
import { TrendingUp, Bus, Users, Banknote, ShieldCheck, Accessibility } from "lucide-react";

export function ExecutiveDashboardPage() {
  const trips = DataStore.trips();
  const transactions = DataStore.transactions().filter((t) => t.status === "Success");
  const buses = DataStore.buses();
  const incidents = DataStore.incidents();

  const completed = trips.filter((t) => t.status === "Completed").length;
  const total = trips.length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  const routeRevenue = DataStore.routes().map((r) => ({
    name: r.code,
    revenue: transactions.filter((t) => t.routeId === r.id).reduce((s, t) => s + t.amount, 0) / 100,
  }));

  const incidentTrend = [
    { day: "Mon", incidents: 2 },
    { day: "Tue", incidents: 1 },
    { day: "Wed", incidents: 3 },
    { day: "Thu", incidents: 2 },
    { day: "Fri", incidents: 4 },
    { day: "Sat", incidents: 2 },
    { day: "Sun", incidents: 1 },
  ];

  return (
    <div>
      <PageHeader title="Executive Analytics Dashboard" subtitle="Read-only leadership overview" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Revenue" value={formatUGX(transactions.reduce((s, t) => s + t.amount, 0))} icon={<Banknote className="h-5 w-5" />} />
        <StatCard title="Trip Completion" value={`${completionRate}%`} icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard title="Fleet Utilization" value={`${Math.round((buses.filter((b) => b.status === "Active").length / buses.length) * 100)}%`} icon={<Bus className="h-5 w-5" />} />
        <StatCard title="Passenger Growth" value="+8.4%" icon={<Users className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Route</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={routeRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(v) => `UGX ${Number(v ?? 0).toLocaleString()}`} />
                <Bar dataKey="revenue" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Incident Trends</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={incidentTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="incidents" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard title="Open Incidents" value={incidents.filter((i) => i.status !== "Closed" && i.status !== "Resolved").length} icon={<ShieldCheck className="h-5 w-5" />} />
        <StatCard title="Accessibility Cases" value={DataStore.assistanceRequests().filter((a) => a.status !== "Completed").length} icon={<Accessibility className="h-5 w-5" />} />
        <StatCard title="Avg. Passenger Load" value="41" subtitle="per active trip" icon={<Users className="h-5 w-5" />} />
      </div>
    </div>
  );
}
