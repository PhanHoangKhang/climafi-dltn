import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ChevronDown,
  CloudRain,
  Plus,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import DashboardTopbar from "../components/layout/DashboardTopbar";
import { mockSMEs } from "../data/mockSMEs";
import { useAssessments } from "../features/assessment/AssessmentContext";
import { money } from "../features/assessment/assessmentData";

const riskColors: Record<string, string> = {
  Low: "bg-risk-low",
  Moderate: "bg-risk-medium",
  High: "bg-risk-high",
  Critical: "bg-risk-critical",
};
const riskBackgrounds: Record<string, string> = {
  Low: "bg-[var(--color-risk-low-bg)] text-risk-low",
  Moderate: "bg-[var(--color-risk-medium-bg)] text-risk-medium",
  High: "bg-[var(--color-risk-high-bg)] text-risk-high",
  Critical: "bg-[var(--color-risk-critical-bg)] text-risk-critical",
};
const riskLevels = ["Low", "Moderate", "High", "Critical"] as const;

export default function DashboardPage() {
  const { assessments } = useAssessments();
  const high = assessments.filter((item) => item.score >= 55);
  const assessedValue = high.reduce((sum, item) => sum + item.assetValue, 0);
  const distribution = riskLevels.map((level) => ({
    level,
    count: assessments.filter((item) => item.level === level).length,
  }));
  const total = assessments.length;
  const share = (count: number) =>
    total ? Math.round((count / total) * 100) : 0;

  return (
    <div className="min-h-screen bg-surface-secondary text-text-primary">
      <DashboardSidebar />
      <main className="min-w-0 pt-14 md:ml-60 md:pt-0">
        <DashboardTopbar />
        <div className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[11px] font-medium tracking-[.12em] text-text-muted">
                CLIMAFI PORTFOLIO <span className="px-1 text-brand">·</span>{" "}
                {mockSMEs[0]?.location.city.toUpperCase()}
              </p>
              <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
                Good morning!
              </h1>
              <p className="mt-1.5 text-sm text-text-secondary">
                Here’s your climate risk overview for this portfolio.
              </p>
            </div>
            <Link
              to="/assessments/new"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-sm font-medium text-text-inverse no-underline transition hover:bg-text-secondary"
            >
              <Plus size={17} /> New assessment
            </Link>
          </div>
          <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Metric
              title="SMEs assessed"
              value={String(total)}
              note={`${mockSMEs.length} businesses in mock portfolio`}
              icon={<ShieldCheck size={18} />}
              tone="bg-brand-light text-brand-hover"
            />
            <Metric
              title="High risk asset value"
              value={money(assessedValue)}
              note={
                <>
                  <ArrowDownRight size={14} /> Assessed assets rated high or
                  above
                </>
              }
              icon={<ShieldAlert size={18} />}
              tone="bg-[var(--color-risk-high-bg)] text-risk-high"
            />
            <Metric
              title="Portfolio at risk"
              value={`${mockSMEs.length ? Math.round((high.length / mockSMEs.length) * 100) : 0}%`}
              note={`${high.length} assessed high-risk businesses`}
              icon={<Activity size={18} />}
              tone="bg-[var(--color-risk-medium-bg)] text-risk-medium"
            />
            <Metric
              title="Assessments"
              value={String(total)}
              note="From available assessment data"
              icon={<TrendingUp size={18} />}
              tone="bg-[var(--color-risk-low-bg)] text-risk-low"
            />
          </section>
          <section className="grid gap-4 xl:grid-cols-[1.1fr_.9fr]">
            <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-medium">
                    Portfolio risk distribution
                  </h2>
                  <p className="mt-1 text-xs text-text-secondary">
                    Risk levels from available assessments
                  </p>
                </div>
                <span className="rounded-md border border-border px-2.5 py-1.5 text-xs text-text-secondary">
                  All sectors <ChevronDown className="ml-2 inline" size={13} />
                </span>
              </div>
              {total ? (
                <div className="mt-6 grid gap-6 sm:grid-cols-[minmax(0,1fr)_200px] sm:items-center">
                  <div className="space-y-4">
                    {distribution.map(({ level, count }) => (
                      <div key={level}>
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span className="text-text-secondary">
                            {level} risk
                          </span>
                          <span className="font-medium">
                            {share(count)}%{" "}
                            <span className="font-normal text-text-muted">
                              ({count})
                            </span>
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-surface-secondary">
                          <div
                            className={`h-full ${riskColors[level]}`}
                            style={{ width: `${share(count)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col items-center justify-center rounded-md bg-surface-secondary px-5 py-7">
                    <span className="text-3xl font-medium">{total}</span>
                    <span className="mt-1 text-xs text-text-secondary">
                      assessed businesses
                    </span>
                  </div>
                </div>
              ) : (
                <div className="my-8 rounded-md bg-surface-secondary p-6 text-center text-sm text-text-secondary">
                  No risk distribution is available yet.
                </div>
              )}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-text-muted">
                <span>Data from mock fixtures</span>
                <a
                  href="#assessment-history"
                  className="inline-flex items-center gap-1 text-brand-hover no-underline"
                >
                  View assessments <ArrowRight size={13} />
                </a>
              </div>
            </article>
            <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-base font-medium">Risk insights</h2>
                  <p className="mt-1 text-xs text-text-secondary">
                    Signals from available assessment data
                  </p>
                </div>
                <CloudRain size={18} className="text-brand" />
              </div>
              {assessments.length ? (
                <>
                  <div className="mt-5 rounded-md border border-border bg-surface-secondary p-4">
                    <b className="text-sm font-medium">
                      {assessments[0].hazard} exposure identified
                    </b>
                    <p className="mt-1.5 text-xs leading-5 text-text-secondary">
                      {assessments[0].business} has a{" "}
                      {assessments[0].level.toLowerCase()} climate risk score of{" "}
                      {assessments[0].score}.
                    </p>
                  </div>
                  <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2">
                    <div>
                      <span className="block text-text-muted">Industry</span>
                      <b className="mt-1 block font-medium">
                        {assessments[0].industry}
                      </b>
                    </div>
                    <div>
                      <span className="block text-text-muted">
                        Business location
                      </span>
                      <b className="mt-1 block font-medium">
                        {assessments[0].location}
                      </b>
                    </div>
                  </div>
                </>
              ) : (
                <p className="my-6 text-sm text-text-secondary">
                  Create an assessment to see portfolio risk insights.
                </p>
              )}
              <Link
                to="/assessments/new"
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-brand-hover no-underline"
              >
                Assess a business <ArrowRight size={14} />
              </Link>
            </article>
          </section>
          <section
            className="grid gap-4 xl:grid-cols-[1.55fr_.85fr]"
            id="assessment-history"
          >
            <article className="overflow-hidden rounded-md border border-border bg-surface">
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <h2 className="text-base font-medium">Recent assessments</h2>
                  <p className="mt-1 text-xs text-text-secondary">
                    Latest assessments from the mock data
                  </p>
                </div>
                <Link
                  to="/assessments/new"
                  className="inline-flex items-center gap-1 text-xs font-medium text-brand-hover no-underline"
                >
                  New <ArrowRight size={13} />
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] border-collapse text-left">
                  <thead className="bg-surface-secondary text-[10px] tracking-wide text-text-muted">
                    <tr>
                      {[
                        "BUSINESS",
                        "HAZARD",
                        "SCORE",
                        "RISK LEVEL",
                        "ASSESSED",
                        "",
                      ].map((label) => (
                        <th
                          key={label}
                          className="px-4 py-2.5 font-medium first:pl-5"
                        >
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {assessments.slice(0, 5).map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-border text-xs"
                      >
                        <td className="px-4 py-3 first:pl-5">
                          <Link
                            to={`/assessments/${item.id}`}
                            className="flex items-center gap-2.5 text-inherit no-underline"
                          >
                            <span className="grid size-8 place-items-center rounded-md bg-brand-light font-medium text-brand-hover">
                              {item.business[0]}
                            </span>
                            <span>
                              <b className="block max-w-52 truncate font-medium">
                                {item.business}
                              </b>
                              <small className="mt-1 block text-[11px] text-text-muted">
                                {item.location}
                              </small>
                            </span>
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-text-secondary">
                          <span className="inline-flex items-center gap-1.5">
                            <CloudRain size={14} />
                            {item.hazard}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium">
                          {item.score}
                          <span className="font-normal text-text-muted">
                            {" "}
                            / 100
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] ${riskBackgrounds[item.level]}`}
                          >
                            <i
                              className={`size-1.5 rounded-full ${riskColors[item.level]}`}
                            />
                            {item.level}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-text-secondary">
                          {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                            "en-GB",
                            { day: "2-digit", month: "short", year: "numeric" },
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            to={`/assessments/${item.id}`}
                            aria-label={`View ${item.business}`}
                            className="text-text-muted hover:text-brand"
                          >
                            <ArrowRight size={15} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {!total && (
                <p className="p-5 text-sm text-text-secondary">
                  No assessment data yet.{" "}
                  <Link className="text-brand-hover" to="/assessments/new">
                    Create an assessment
                  </Link>
                  .
                </p>
              )}
            </article>
            <article className="rounded-md border border-border bg-surface p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-base font-medium">High-risk SMEs</h2>
                  <p className="mt-1 text-xs text-text-secondary">
                    Businesses rated high or critical
                  </p>
                </div>
                <span className="rounded bg-surface-secondary px-2 py-1 text-xs">
                  {high.length}
                </span>
              </div>
              <div className="mt-3 divide-y divide-border">
                {high.slice(0, 4).map((item) => (
                  <Link
                    key={item.id}
                    to={`/assessments/${item.id}`}
                    className="flex items-center gap-2.5 py-3 text-inherit no-underline"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-brand-light text-xs font-medium text-brand-hover">
                      {item.business[0]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <b className="block truncate text-xs font-medium">
                        {item.business}
                      </b>
                      <small className="mt-1 block truncate text-[11px] text-text-muted">
                        {item.location}
                      </small>
                    </span>
                    <span
                      className={`rounded px-2 py-1 text-[11px] ${riskBackgrounds[item.level]}`}
                    >
                      {item.score}
                    </span>
                  </Link>
                ))}
              </div>
              {!high.length && (
                <p className="my-5 text-sm text-text-secondary">
                  No high-risk assessments in the available data.
                </p>
              )}
              <Link
                to="/assessments/new"
                className="mt-2 inline-flex items-center gap-1 border-t border-border pt-3 text-xs font-medium text-brand-hover no-underline"
              >
                Assess a business <ArrowRight size={14} />
              </Link>
            </article>
          </section>
          <footer className="flex flex-wrap justify-between gap-2 pb-2 text-[11px] text-text-muted">
            <span>© 2026 ClimaFi</span>
            <span>Illustrative data from project mock fixtures</span>
            <a href="#assessment-history" className="text-text-secondary">
              Assessment history
            </a>
          </footer>
        </div>
      </main>
    </div>
  );
}

function Metric({
  title,
  value,
  note,
  icon,
  tone,
}: {
  title: string;
  value: string;
  note: React.ReactNode;
  icon: React.ReactNode;
  tone: string;
}) {
  return (
    <article className="rounded-md border border-border bg-surface p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs text-text-secondary">{title}</span>
        <span className={`grid size-8 place-items-center rounded-md ${tone}`}>
          {icon}
        </span>
      </div>
      <b className="mt-3 block text-2xl font-medium tracking-tight">{value}</b>
      <div className="mt-1 flex items-center gap-1 text-[11px] text-text-muted">
        {note}
      </div>
    </article>
  );
}
