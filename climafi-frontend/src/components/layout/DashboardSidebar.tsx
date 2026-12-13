import {
  ArrowLeft,
  BarChart3,
  Building2,
  Calculator,
  ClipboardCheck,
  FileText,
  Grid2X2,
  Leaf,
  ShieldCheck,
  CloudRain,
} from "lucide-react";
import { Link } from "react-router-dom";

type DashboardSidebarProps = {
  active?:
    | "dashboard"
    | "portfolio"
    | "assessments"
    | "solutions"
    | "simulation"
    | "financing"
    | "tracking"
    | "monitoring";
};

const baseItemClass =
  "flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-sm font-medium text-text-primary no-underline transition-colors";

export default function DashboardSidebar({
  active = "dashboard",
}: DashboardSidebarProps) {
  return (
    <aside className="fixed inset-x-0 top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:inset-y-0 md:right-auto md:h-screen md:w-60 md:flex-col md:items-stretch md:justify-start md:overflow-y-auto md:rounded-r-xl md:border-r md:border-t-0 md:px-4 md:py-5">
      <Link
        to="/dashboard"
        className="flex shrink-0 items-center gap-2.5 px-0.5 text-xl font-semibold tracking-tight text-text-primary no-underline"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand">
          <CloudRain size={21} className="text-white" />
        </span>
        <span>climafi</span>
      </Link>

      <span className="text-xs text-text-secondary md:hidden">
        Portfolio workspace
      </span>

      <nav
        className="hidden w-full flex-1 md:mt-6 md:block"
        aria-label="Main navigation"
      >
        <div className="border-t border-border pt-5">
          <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-text-secondary">
            WORKSPACE
          </p>

          <div className="space-y-1">
            <NavLink
              to="/dashboard"
              icon={<Grid2X2 size={19} strokeWidth={1.8} />}
              label="Overview"
              active={active === "dashboard"}
            />

            <NavLink
              to="/portfolio"
              icon={<Building2 size={19} strokeWidth={1.8} />}
              label="SME Portfolio"
              active={active === "portfolio"}
            />

            <NavLink
              to="/assessment"
              icon={<ShieldCheck size={19} strokeWidth={1.8} />}
              label="Climate Assessments"
              active={active === "assessments"}
            />

            <NavLink
              to="/solutions"
              icon={<Leaf size={19} strokeWidth={1.8} />}
              label="Adaptation Solutions"
              active={active === "solutions"}
            />

            <NavLink
              to="/simulation"
              icon={<Calculator size={19} strokeWidth={1.8} />}
              label="Financial Simulation"
              active={active === "simulation"}
            />

            <NavLink
              to="/financing-reports"
              icon={<FileText size={19} strokeWidth={1.8} />}
              label="Financing Reports"
              active={active === "financing"}
            />
          </div>
        </div>

        <div className="mt-5 border-t border-border pt-5">
          <p className="mb-2 px-3 text-xs font-semibold tracking-wider text-text-secondary">
            MONITORING
          </p>

          <div className="space-y-1">
            <NavLink
              to="/project-tracking"
              icon={<ClipboardCheck size={19} strokeWidth={1.8} />}
              label="Project Tracking"
              active={active === "tracking"}
            />

            <NavLink
              to="/monitoring-reports"
              icon={<BarChart3 size={19} strokeWidth={1.8} />}
              label="Monitoring Reports"
              active={active === "monitoring"}
            />
          </div>
        </div>
      </nav>

      <div className="hidden w-full md:mt-auto md:block">
        <div className="mb-5 rounded-xl border border-border bg-surface-secondary p-4">
          <div className="mb-3 grid size-9 place-items-center rounded-lg bg-brand-light text-brand">
            <Leaf size={19} />
          </div>

          <p className="text-sm font-semibold text-text-primary">
            Climate-ready finance
          </p>

          <p className="mt-1.5 text-xs leading-5 text-text-secondary">
            Understand exposure. Make resilient decisions.
          </p>
        </div>
        <div className="border-t border-border pt-3">
          <Link
            to="/"
            className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-text-secondary no-underline transition-colors hover:bg-surface-secondary hover:text-text-primary"
          >
            <ArrowLeft size={18} strokeWidth={1.8} />
            Back to home
          </Link>
        </div>
      </div>
    </aside>
  );
}

function NavLink({
  to,
  icon,
  label,
  active = false,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <Link
      to={to}
      aria-current={active ? "page" : undefined}
      className={`${baseItemClass} ${
        active ? "bg-brand-light" : "hover:bg-surface-secondary"
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
}
