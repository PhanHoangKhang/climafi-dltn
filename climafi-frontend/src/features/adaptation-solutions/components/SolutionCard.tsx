import { useState } from "react";
import {
  CalendarDays,
  Check,
  CloudRain,
  Droplets,
  Sun,
  Wind,
  Zap,
} from "lucide-react";
import type { AdaptationSolution } from "../../../data/mockSolutions";

type Props = {
  solution: AdaptationSolution;
  selected: boolean;
  onSelect: () => void;
  onDetails: () => void;
};
const hazardIcon = {
  Flood: CloudRain,
  Heat: Sun,
  Drought: Droplets,
  Storm: Wind,
};

export default function SolutionCard({
  solution,
  selected,
  onSelect,
  onDetails,
}: Props) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-md border bg-surface transition-colors ${selected ? "border-brand" : "border-border hover:border-brand/50"}`}
    >
      <div className="relative h-44 bg-surface-secondary">
        <img
          src={imageFailed ? "" : solution.imageUrl}
          onError={() => setImageFailed(true)}
          alt={`${solution.name} illustrative example`}
          className={`h-full w-full object-cover ${imageFailed ? "hidden" : ""}`}
        />
        {imageFailed && (
          <div className="grid h-full place-items-center text-brand/60">
            <Zap size={40} />
          </div>
        )}
        <span className="absolute left-3 top-3 rounded bg-surface/95 px-2.5 py-1.5 text-[11px] font-medium text-brand-hover">
          {solution.category}
        </span>
        <button
          type="button"
          aria-label={`${selected ? "Remove" : "Select"} ${solution.name}`}
          aria-pressed={selected}
          onClick={onSelect}
          className={`absolute right-3 top-3 grid size-8 place-items-center rounded-md border ${selected ? "border-brand bg-brand text-text-inverse" : "border-border bg-surface/95 text-transparent hover:text-brand"}`}
        >
          <Check size={16} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-base font-medium leading-6">{solution.name}</h2>
          <span
            className={`shrink-0 rounded px-2 py-1 text-[10px] ${solution.effectiveness === "High" ? "bg-[var(--color-risk-low-bg)] text-risk-low" : "bg-[var(--color-risk-medium-bg)] text-risk-medium"}`}
          >
            <i className="mr-1 inline-block size-1.5 rounded-full bg-current" />
            {solution.effectiveness} · illustrative
          </span>
        </div>
        <p className="mt-2 min-h-10 text-xs leading-5 text-text-secondary">
          {solution.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {solution.hazards.map((hazard) => {
            const Icon = hazardIcon[hazard];
            return (
              <span
                key={hazard}
                className="inline-flex items-center gap-1.5 rounded bg-brand-soft px-2 py-1 text-[11px] text-brand-hover"
              >
                <Icon size={13} />
                {hazard}
              </span>
            );
          })}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 rounded-md bg-surface-secondary p-3">
          <Value
            label="Investment"
            value={formatMoney(solution.estimatedCost)}
          />
          <Value
            label="Maintenance / yr"
            value={formatMoney(solution.annualMaintenanceCost)}
          />
          <Value
            label="Loss reduction / yr"
            value={formatMoney(solution.expectedLossReduction)}
          />
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-text-secondary">
          <CalendarDays size={14} className="text-text-muted" />
          Implementation: {solution.implementationDuration}
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {solution.suitableFor.map((industry) => (
            <span
              key={industry}
              className="rounded border border-border px-2 py-1 text-[10px] text-text-secondary"
            >
              {industry}
            </span>
          ))}
        </div>
        <div className="mt-auto flex gap-2 pt-4">
          <button
            type="button"
            onClick={onDetails}
            className="flex-1 rounded-md border border-border px-3 py-2.5 text-xs font-medium hover:bg-surface-secondary"
          >
            View details
          </button>
          <button
            type="button"
            onClick={onSelect}
            className={`flex-1 rounded-md px-3 py-2.5 text-xs font-medium ${selected ? "bg-brand-light text-brand-hover" : "bg-brand text-text-inverse hover:bg-brand-hover"}`}
          >
            {selected ? "Selected ✓" : "Select solution"}
          </button>
        </div>
      </div>
    </article>
  );
}

function Value({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <span className="block text-[10px] leading-4 text-text-muted">
        {label}
      </span>
      <b className="mt-1 block truncate text-xs font-medium">{value}</b>
    </div>
  );
}
function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);
}
