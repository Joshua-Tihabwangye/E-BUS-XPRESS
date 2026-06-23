import { useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DEMO_USERS } from "@/services/seed/users";
import { ROLES } from "@/config/permissions";
import { useAuthStore } from "@/lib/auth/store";
import type { User, RoleKey } from "@/types/domain";

export function SystemUsersPage() {
  const currentUser = useAuthStore((s) => s.user);
  const switchRole = useAuthStore((s) => s.switchRole);
  const [users, setUsers] = useState<User[]>(DEMO_USERS);

  const changeRole = (id: string, role: RoleKey) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
  };

  return (
    <div>
      <PageHeader title="Users & Roles" subtitle="Manage internal users and role assignments">
        <Button>+ Invite User</Button>
      </PageHeader>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Demo Switch</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{ROLES[u.role].label}</TableCell>
                  <TableCell>
                    <Badge variant={u.active ? "success" : "neutral"}>{u.active ? "Active" : "Inactive"}</Badge>
                  </TableCell>
                  <TableCell>
                    {currentUser?.email === u.email ? (
                      <span className="text-xs text-slate-400">Current user</span>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => switchRole(u.role)}>
                        Switch to role
                      </Button>
                    )}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={u.role}
                      onChange={(e) => changeRole(u.id, e.target.value as RoleKey)}
                      className="w-48"
                    >
                      {Object.entries(ROLES).map(([key, role]) => (
                        <option key={key} value={key}>{role.label}</option>
                      ))}
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
