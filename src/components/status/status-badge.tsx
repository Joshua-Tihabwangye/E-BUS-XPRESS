import { Badge, type BadgeVariant } from "@/components/ui/badge";

const statusMap: Record<string, BadgeVariant> = {
  Active: "success",
  Available: "success",
  Ready: "success",
  Completed: "success",
  Verified: "success",
  Resolved: "success",
  Closed: "success",
  Success: "success",
  Departed: "info",
  Charging: "info",
  Boarding: "info",
  InProgress: "info",
  "In Progress": "info",
  Scheduled: "neutral",
  Pending: "warning",
  Reported: "neutral",
  Triaged: "neutral",
  Assigned: "info",
  Delayed: "warning",
  Warning: "warning",
  Unavailable: "danger",
  Cancelled: "danger",
  Critical: "danger",
  Failed: "danger",
  Escalated: "danger",
  Open: "warning",
  "Under Maintenance": "warning",
  "Needs Inspection": "warning",
  Offline: "danger",
};

export function StatusBadge({ status }: { status: string }) {
  const variant = statusMap[status] ?? "neutral";
  return <Badge variant={variant}>{status}</Badge>;
}
