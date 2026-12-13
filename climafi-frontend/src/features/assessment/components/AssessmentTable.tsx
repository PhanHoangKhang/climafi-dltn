import { Link } from "react-router-dom";
import { mockSMEs } from "../../../data/mockSMEs";
import type { Assessment } from "../assessmentData";
import { RiskBadge } from "./AssessmentFormControls";

export type AssessmentRow = {
  smeId: string;
  name: string;
  industry: string;
  location: string;
  assessment?: Assessment;
};

export function assessmentRows(assessments: Assessment[]): AssessmentRow[] {
  const portfolioRows = mockSMEs.map((sme) => ({
    smeId: sme.id,
    name: sme.businessName,
    industry: sme.industry,
    location: `${sme.location.district}, ${sme.location.city}`,
    assessment: assessments.find((item) => item.smeId === sme.id),
  }));
  const portfolioIds = new Set(mockSMEs.map((sme) => sme.id));
  const unlisted = assessments.filter((item) => !item.smeId || !portfolioIds.has(item.smeId)).map((item) => ({
    smeId: item.smeId ?? item.id,
    name: item.business,
    industry: item.industry,
    location: item.location,
    assessment: item,
  }));
  return [...portfolioRows, ...unlisted];
}

export default function AssessmentTable({ rows }: { rows: AssessmentRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="w-full min-w-[900px] border-collapse text-left text-sm">
        <thead className="bg-surface-secondary text-[11px] font-medium uppercase tracking-wide text-text-muted">
          <tr>
            {[
              "Assessment ID",
              "SME",
              "Industry",
              "Location",
              "Primary hazard",
              "Risk level",
              "Status",
              "Updated",
            ].map((label) => (
              <th className="px-4 py-3" key={label}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row) => {
            const item = row.assessment;
            return (
              <tr key={row.smeId} className="hover:bg-surface-secondary/70">
                <td className="px-4 py-3 font-medium">{item?.id ?? "—"}</td>
                <td className="px-4 py-3">
                  <Link
                    className="font-medium text-text-primary no-underline hover:text-brand-hover"
                    to={
                      item
                        ? `/assessment/${item.id}`
                        : `/assessment/new?smeId=${row.smeId}`
                    }
                  >
                    {row.name}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded bg-brand-light px-2 py-1 text-xs text-brand-hover">
                    {row.industry}
                  </span>
                </td>
                <td className="px-4 py-3">{row.location}</td>
                <td className="px-4 py-3">{item?.hazard ?? "—"}</td>
                <td className="px-4 py-3">
                  {item ? <RiskBadge level={item.level} /> : "—"}
                </td>
                <td className="px-4 py-3">
                  <StatusLabel status={item?.status ?? "Incomplete profile"} />
                </td>
                <td className="px-4 py-3 text-text-secondary">
                  {item
                    ? new Date(`${item.date}T00:00:00`).toLocaleDateString(
                        "en-GB",
                        { day: "2-digit", month: "short", year: "numeric" },
                      )
                    : "—"}
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={8}
                className="px-4 py-12 text-center text-text-secondary"
              >
                No assessments match these filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function StatusLabel({ status }: { status: string }) {
  const pending = status === "Pending Review";
  const incomplete = status === "Incomplete profile";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs ${incomplete ? "bg-surface-secondary text-text-secondary" : pending ? "bg-[var(--color-risk-medium-bg)] text-risk-medium" : "bg-[var(--color-risk-low-bg)] text-risk-low"}`}
    >
      <i className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
