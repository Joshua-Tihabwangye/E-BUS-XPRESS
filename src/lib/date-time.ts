import { format, parseISO } from "date-fns";

export const TIMEZONE = "Africa/Kampala";

export function formatDateTime(iso: string | Date): string {
  const date = typeof iso === "string" ? parseISO(iso) : iso;
  return format(date, "MMM d, yyyy HH:mm");
}

export function formatDate(iso: string | Date): string {
  const date = typeof iso === "string" ? parseISO(iso) : iso;
  return format(date, "MMM d, yyyy");
}

export function formatTime(iso: string | Date): string {
  const date = typeof iso === "string" ? parseISO(iso) : iso;
  return format(date, "HH:mm");
}

export function nowISO(): string {
  return new Date().toISOString();
}
