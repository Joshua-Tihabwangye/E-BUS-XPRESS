import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/auth/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield, AlertCircle } from "lucide-react";
import { DEMO_USERS } from "@/services/seed/users";

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("super@ebusxpress.ug");
  const [password, setPassword] = useState("password");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const user = login(email, password);
    if (user) {
      navigate("/", { replace: true });
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary-50 to-white p-4">
      <div className="w-full max-w-md rounded-2xl border border-primary-100 bg-white p-8 shadow-xl">
        <div className="flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-200">
            <Shield className="h-8 w-8" />
          </div>
        </div>
        <h1 className="mt-5 text-center text-2xl font-bold text-slate-900">
          E-Bus Xpress Admin Console
        </h1>
        <p className="mt-1 text-center text-sm text-slate-500">
          Operations, Finance, Fleet & Service Management
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@ebusxpress.ug"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-md bg-red-50 p-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}

          <Button type="submit" size="lg" className="w-full">
            Sign in
          </Button>
        </form>

        <div className="mt-6 rounded-md bg-primary-50 p-3 text-xs text-primary-800">
          <p className="font-semibold mb-1">Demo accounts (any password works):</p>
          <ul className="space-y-0.5">
            {DEMO_USERS.slice(0, 5).map((u) => (
              <li key={u.id}>
                {u.email} — {u.role.replace(/_/g, " ")}
              </li>
            ))}
            <li>...and {DEMO_USERS.length - 5} more</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
