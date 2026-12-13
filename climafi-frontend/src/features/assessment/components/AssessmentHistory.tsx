import { ArrowRight, CloudRain } from "lucide-react";
import { Link } from "react-router-dom";
import type { Assessment } from "../assessmentData";
import { RiskBadge } from "./AssessmentFormControls";

export default function AssessmentHistory({
  assessments,
}: {
  assessments: Assessment[];
}) {
  return (
    <section className="mt-5 overflow-hidden rounded-md border border-border bg-surface">
      <div className="flex items-center justify-between p-4 sm:p-5">
        <div>
          <h2 className="text-sm font-medium">Assessment history</h2>
          <p className="mt-1 text-xs text-text-secondary">
            Recent assessments in this workspace
          </p>
        </div>
        <span className="rounded bg-surface-secondary px-2 py-1 text-xs">
          {assessments.length}
        </span>
      </div>
      <div className="divide-y divide-border px-4 sm:px-5">
        {assessments.slice(0, 5).map((item) => (
          <Link
            key={item.id}
            to={`/assessments/${item.id}`}
            className="flex min-h-14 items-center gap-3 py-2 text-inherit no-underline"
          >
            <span className="min-w-0 flex-1">
              <b className="block truncate text-xs font-medium">
                {item.business}
              </b>
              <small className="mt-1 block truncate text-[11px] text-text-muted">
                {item.id} · {item.location}
              </small>
            </span>
            <span className="hidden text-xs text-text-secondary sm:inline-flex">
              <CloudRain size={14} className="mr-1.5" />
              {item.hazard}
            </span>
            <RiskBadge level={item.level} />
            <b className="w-7 text-right text-xs font-medium">{item.score}</b>
            <ArrowRight size={14} className="text-text-muted" />
          </Link>
        ))}
      </div>
    </section>
  );
}
