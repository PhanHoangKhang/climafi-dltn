import type { RiskLevel } from "../assessmentData";

export const assessmentFieldClass =
  "h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-text-primary outline-none placeholder:text-text-muted focus:border-brand";
const riskClasses: Record<RiskLevel, string> = {
  Low: "bg-[var(--color-risk-low-bg)] text-risk-low",
  Moderate: "bg-[var(--color-risk-medium-bg)] text-risk-medium",
  High: "bg-[var(--color-risk-high-bg)] text-risk-high",
  Critical: "bg-[var(--color-risk-critical-bg)] text-risk-critical",
};

export function FormSection({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-7 place-items-center rounded-full bg-brand-light text-xs font-medium text-brand-hover">
        {number}
      </span>
      <div>
        <h2 className="text-sm font-medium">{title}</h2>
        <p className="mt-0.5 text-xs text-text-secondary">{description}</p>
      </div>
    </div>
  );
}

export function RangeField({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number | null;
  onChange: (value: number) => void;
  hint: string;
}) {
  return (
    <label className="block">
      <span className="flex justify-between text-xs text-text-secondary">
        {label}
        <b className="font-medium text-text-primary">
          {value ?? "Set value"}
          {value !== null && (
            <span className="font-normal text-text-muted"> / 100</span>
          )}
        </b>
      </span>
      <input
        aria-label={label}
        className="mt-3 block w-full accent-brand"
        type="range"
        min="0"
        max="100"
        value={value ?? 0}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <small className="mt-2 block text-[11px] leading-4 text-text-muted">
        {hint}
      </small>
    </label>
  );
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs ${riskClasses[level]}`}
    >
      <i className="size-1.5 rounded-full bg-current" />
      {level}
    </span>
  );
}

export function RequiredMark() {
  return <span className="ml-0.5 text-risk-high">*</span>;
}
