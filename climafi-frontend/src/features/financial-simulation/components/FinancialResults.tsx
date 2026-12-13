import { Activity, Clock3, TrendingUp, Wallet } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { FinancialResults } from "../financialSimulation";

type Props = {
  results: FinancialResults;
  annualAvoidedLosses: number;
  scenarioName: string;
};

export default function FinancialResults({
  results,
  annualAvoidedLosses,
  scenarioName,
}: Props) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-base font-medium">Financial results</h2>
          <p className="mt-1 text-xs text-text-secondary">
            {scenarioName} · annual values in VND
          </p>
        </div>
        <span className="rounded bg-surface px-2.5 py-1.5 text-[11px] text-text-muted">
          Illustrative
        </span>
      </div>
      <section className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
        <Kpi
          title="Estimated avoided losses"
          value={formatMoney(annualAvoidedLosses)}
          note="Per year"
          icon={<Wallet size={17} />}
        />
        <Kpi
          title="ROI"
          value={`${results.roi.toFixed(1)}%`}
          note="Net annual benefit / investment"
          icon={<TrendingUp size={17} />}
        />
        <Kpi
          title="Payback period"
          value={
            results.paybackPeriod === null
              ? "N/A"
              : `${results.paybackPeriod.toFixed(2)} yrs`
          }
          note="Investment / net annual benefit"
          icon={<Clock3 size={17} />}
        />
        <Kpi
          title="DSCR after adaptation"
          value={formatRatio(results.dscrAfter)}
          note={
            results.dscrBefore === null
              ? "Operating cash flow is not in the SME fixture"
              : `Before adaptation: ${formatRatio(results.dscrBefore)}`
          }
          icon={<Activity size={17} />}
        />
      </section>
      <CashFlowChart projection={results.projection} />
      <p className="text-[11px] leading-5 text-text-muted">
        ROI and payback use annual avoided losses less annual solution
        maintenance. DSCR includes calculated debt service and the SME’s
        existing cash flow and debt service. These estimates do not include any
        unprovided assumptions.
      </p>
    </div>
  );
}

export function CashFlowChart({
  projection,
}: {
  projection: FinancialResults["projection"];
}) {
  return (
    <section className="rounded-md border border-border bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-medium">Cash flow projection</h3>
          <p className="mt-1 text-xs text-text-secondary">
            Year 0 investment followed by annual net avoided loss.
          </p>
        </div>
        <span className="text-[11px] text-text-muted">VND millions</span>
      </div>
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={projection}
            margin={{ top: 8, right: 8, left: 4, bottom: 4 }}
          >
            <CartesianGrid
              stroke="var(--color-border)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="year"
              tickFormatter={(year) => `Year ${year}`}
              tick={{ fontSize: 11, fill: "var(--color-text-muted)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(value) =>
                `${Math.round(Number(value) / 1_000_000)}`
              }
              tick={{ fontSize: 11, fill: "var(--color-text-muted)" }}
              axisLine={false}
              tickLine={false}
              width={42}
            />
            <ReferenceLine
              y={0}
              stroke="var(--color-text-muted)"
              strokeOpacity={0.35}
            />
            <Tooltip
              formatter={(value) => formatMoney(Number(value))}
              labelFormatter={(label) => `Year ${label}`}
              contentStyle={{
                border: "1px solid var(--color-border)",
                borderRadius: 6,
                fontSize: 12,
                background: "var(--color-surface)",
              }}
            />
            <Bar
              dataKey="cashFlow"
              name="Cash flow"
              fill="var(--color-brand)"
              radius={[3, 3, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function Kpi({
  title,
  value,
  note,
  icon,
}: {
  title: string;
  value: string;
  note: string;
  icon: React.ReactNode;
}) {
  return (
    <article className="rounded-md border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs text-text-secondary">{title}</span>
        <span className="grid size-8 place-items-center rounded-md bg-brand-light text-brand-hover">
          {icon}
        </span>
      </div>
      <b className="mt-3 block break-words text-xl font-medium tracking-tight">
        {value}
      </b>
      <p className="mt-1 text-[11px] text-text-muted">{note}</p>
    </article>
  );
}
function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}
function formatRatio(value: number | null) {
  return value === null ? "N/A" : `${value.toFixed(2)}×`;
}
