import { Check, MousePointer2 } from "lucide-react";
import type { Scenario } from "../financialSimulation";

export default function ScenarioComparison({
  scenarios,
  selectedId,
  onSelect,
}: {
  scenarios: Scenario[];
  selectedId: string;
  onSelect: (scenario: Scenario) => void;
}) {
  return (
    <section className="rounded-md border border-border bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-medium">Scenario comparison</h2>
          <p className="mt-1 text-xs text-text-secondary">
            Select a row to view its KPI results and cash flow projection.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-text-muted">
          <MousePointer2 size={13} /> Select scenario
        </span>
      </div>
      <div className="mt-4 overflow-x-auto">
        <div className="min-w-[850px]">
          <div className="grid grid-cols-[minmax(190px,1.5fr)_repeat(5,minmax(115px,1fr))] gap-3 border-b border-border px-3 py-2 text-[10px] font-medium tracking-wide text-text-muted">
            <span>SCENARIO</span>
            <span>INVESTMENT COST</span>
            <span>AVOIDED LOSSES / YR</span>
            <span>ROI</span>
            <span>PAYBACK</span>
            <span>DSCR</span>
          </div>
          <div className="divide-y divide-border">
            {scenarios.map((scenario) => {
              const selected = selectedId === scenario.id;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onSelect(scenario)}
                  className={`grid w-full grid-cols-[minmax(190px,1.5fr)_repeat(5,minmax(115px,1fr))] items-center gap-3 px-3 py-3 text-left text-xs transition-colors ${selected ? "bg-brand-soft" : "hover:bg-surface-secondary"}`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`grid size-5 shrink-0 place-items-center rounded-full border ${selected ? "border-brand bg-brand text-text-inverse" : "border-border text-transparent"}`}
                    >
                      <Check size={12} />
                    </span>
                    <span className="min-w-0">
                      <b className="block truncate font-medium text-text-primary">
                        {scenario.name}
                      </b>
                      <small className="mt-0.5 block truncate text-[10px] text-text-muted">
                        {scenario.solutionName}
                      </small>
                    </span>
                  </span>
                  <b className="font-medium">
                    {formatMoney(scenario.investmentCost)}
                  </b>
                  <span>{formatMoney(scenario.annualAvoidedLosses)}</span>
                  <span>{scenario.results.roi.toFixed(1)}%</span>
                  <span>
                    {scenario.results.paybackPeriod === null
                      ? "N/A"
                      : `${scenario.results.paybackPeriod.toFixed(2)} yrs`}
                  </span>
                  <span>
                    {scenario.results.dscrAfter === null
                      ? "N/A"
                      : `${scenario.results.dscrAfter.toFixed(2)}×`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-5 text-text-muted">
        Alternative solutions use their fixture cost, maintenance and expected
        loss reduction. Their loan amount preserves the financing share set for
        the current setup; interest rate, term, and SME financials stay the
        same.
      </p>
    </section>
  );
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}
