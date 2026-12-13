import type { ReactNode } from "react";
import { FileText } from "lucide-react";

export function ReportMetric({ icon, label, value, note }: { icon: ReactNode; label: string; value: string; note: string }) {
  return <article className="rounded-lg border border-border bg-surface p-4"><span className="grid size-9 place-items-center rounded-md bg-brand-light text-brand-hover">{icon}</span><p className="mt-3 text-xs text-text-secondary">{label}</p><b className="mt-1 block text-xl font-semibold tracking-tight">{value}</b><p className="mt-1 text-[11px] text-text-muted">{note}</p></article>;
}

export function ReviewStatus({ status, dscr }: { status: string; dscr?: number }) {
  const needsAttention = dscr !== undefined && dscr < 1.3;
  const label = needsAttention ? "Needs Attention" : status;
  const style = needsAttention ? "bg-[var(--color-risk-high-bg)] text-risk-high" : status === "Completed" ? "bg-[var(--color-risk-low-bg)] text-risk-low" : "bg-brand-light text-brand-hover";
  return <span className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded px-2 py-1 text-[11px] font-medium ${style}`}><i className="size-1.5 rounded-full bg-current"/>{label}</span>;
}

export function EmptyReports() {
  return <div className="grid justify-items-center px-5 py-12 text-center"><span className="grid size-11 place-items-center rounded-md bg-brand-light text-brand-hover"><FileText size={20}/></span><b className="mt-3 text-sm">No reports found</b><p className="mt-1 text-xs text-text-secondary">Try changing your search or filters.</p></div>;
}
