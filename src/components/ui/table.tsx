import { cn } from "@/lib/formatters";

export function Table({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className="w-full overflow-auto">
      <table className={cn("w-full caption-bottom text-sm", className)}>{children}</table>
    </div>
  );
}

export function TableHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return <thead className={cn("border-b border-primary-100", className)}>{children}</thead>;
}

export function TableBody({ className, children }: { className?: string; children: React.ReactNode }) {
  return <tbody className={cn("divide-y divide-primary-50", className)}>{children}</tbody>;
}

export function TableRow({ className, children }: { className?: string; children: React.ReactNode }) {
  return <tr className={cn("hover:bg-primary-50/50", className)}>{children}</tr>;
}

export function TableHead({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <th className={cn("h-10 px-4 text-left align-middle font-medium text-slate-500", className)}>{children}</th>
  );
}

export function TableCell({
  className,
  children,
  colSpan,
}: {
  className?: string;
  children: React.ReactNode;
  colSpan?: number;
}) {
  return (
    <td colSpan={colSpan} className={cn("p-4 align-middle text-slate-700", className)}>
      {children}
    </td>
  );
}
