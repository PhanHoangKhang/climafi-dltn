import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import DashboardSidebar from "../../../components/layout/DashboardSidebar";

export default function ReportLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-surface-secondary text-text-primary"><DashboardSidebar active="financing"/><main className="min-w-0 pt-14 md:ml-60 md:pt-0"><header className="sticky top-14 z-10 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:top-0 md:px-8"><div className="flex items-center gap-2 text-xs text-text-secondary"><Link to="/dashboard" className="text-inherit no-underline">Workspace</Link><span className="text-text-muted">/</span><Link to="/financing-reports" className="text-text-primary no-underline">Financing Reports</Link></div><span className="hidden text-xs text-text-secondary sm:inline">ClimaFi portfolio</span></header>{children}</main></div>;
}
