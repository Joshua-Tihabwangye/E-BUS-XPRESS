import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

export function UnauthorizedPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-6 text-center">
      <ShieldAlert className="h-16 w-16 text-red-500" />
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Access denied</h1>
      <p className="mt-2 text-slate-600">
        You do not have permission to view this page.
      </p>
      <Link to="/" className="mt-6">
        <Button>Go to dashboard</Button>
      </Link>
    </div>
  );
}
