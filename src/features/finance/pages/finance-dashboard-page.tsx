import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/status/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataStore } from "@/services/data-store";
import { formatUGX } from "@/lib/money";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Banknote, TrendingUp, AlertCircle, Ticket } from "lucide-react";

export function FinanceDashboardPage() {
  const transactions = DataStore.transactions();
  const refunds = DataStore.refunds();
  const routes = DataStore.routes();

  const revenueToday = transactions.filter((t) => t.status === "Success").reduce((s, t) => s + t.amount, 0);
  const failed = transactions.filter((t) => t.status === "Failed").length;
  const pendingRefunds = refunds.filter((r) => r.status === "Pending").length;

  const byMethod = ["MTN MoMo", "Airtel Money"].map((m) => ({
    method: m,
    amount: transactions.filter((t) => t.method === m && t.status === "Success").reduce((s, t) => s + t.amount, 0) / 100,
  }));

  const byRoute = routes.map((r) => ({
    name: r.code,
    amount: transactions.filter((t) => t.routeId === r.id && t.status === "Success").reduce((s, t) => s + t.amount, 0) / 100,
  }));

  return (
    <div>
      <PageHeader title="Revenue Dashboard" subtitle="Finance overview and collections" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Revenue Today" value={formatUGX(revenueToday)} icon={<Banknote className="h-5 w-5" />} />
        <StatCard title="Successful TXNs" value={transactions.filter((t) => t.status === "Success").length} icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard title="Failed TXNs" value={failed} icon={<AlertCircle className="h-5 w-5" />} />
        <StatCard title="Pending Refunds" value={pendingRefunds} icon={<Ticket className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue by Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byMethod}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="method" />
                <YAxis />
                <Tooltip formatter={(v) => `UGX ${Number(v ?? 0).toLocaleString()}`} />
                <Bar dataKey="amount" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by Route</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byRoute}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(v) => `UGX ${Number(v ?? 0).toLocaleString()}`} />
                <Bar dataKey="amount" fill="#16a34a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reference</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Route</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.slice(0, 5).map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.reference}</TableCell>
                    <TableCell>{formatUGX(t.amount)}</TableCell>
                    <TableCell>{t.method}</TableCell>
                    <TableCell><StatusBadge status={t.status} /></TableCell>
                    <TableCell>{DataStore.route(t.routeId ?? "")?.code}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
