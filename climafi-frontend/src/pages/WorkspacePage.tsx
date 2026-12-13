import { useMemo, useState } from "react";
import {
  Activity,
  Building2,
  CheckCircle2,
  CloudRain,
  FileText,
  Leaf,
  MapPin,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { mockAssessments } from "../data/mockAssessments";
import { mockRisk } from "../data/mockRisk";
import { mockSMEs } from "../data/mockSMEs";
import { mockSolutions } from "../data/mockSolutions";
import { money } from "../features/assessment/assessmentData";

export type WorkspaceSection =
  | "portfolio"
  | "solutions"
  | "financing"
  | "tracking"
  | "monitoring";
const sectionInfo: Record<
  WorkspaceSection,
  {
    title: string;
    group:
      | "portfolio"
      | "solutions"
      | "financing"
      | "tracking"
      | "monitoring";
    summary: string;
  }
> = {
  portfolio: {
    title: "SME Portfolio",
    group: "portfolio",
    summary:
      "Explore the businesses and assets in your climate finance portfolio.",
  },
  solutions: {
    title: "Adaptation Solutions",
    group: "solutions",
    summary: "Review adaptation options from the project solution library.",
  },
  financing: {
    title: "Financing Reports",
    group: "financing",
    summary: "Review financing requirements and assessment outcomes.",
  },
  tracking: {
    title: "Project Tracking",
    group: "tracking",
    summary:
      "Track the implementation records available in the mock portfolio.",
  },
  monitoring: {
    title: "Monitoring Reports",
    group: "monitoring",
    summary:
      "Monitor the climate risk indicators and data confidence in the sample assessment.",
  },
};

export default function WorkspacePage({
  section,
}: {
  section: WorkspaceSection;
}) {
  const info = sectionInfo[section];
  return (
    <div className="min-h-screen bg-surface-secondary text-text-primary">
      <DashboardSidebar active={info.group} />
      <main className="min-w-0 pt-14 md:ml-60 md:pt-0">
        <header className="sticky top-14 z-10 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:top-0 md:px-8">
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <Link to="/dashboard" className="text-inherit no-underline">
              Workspace
            </Link>
            <span className="text-text-muted">/</span>
            <span className="text-text-primary">{info.title}</span>
          </div>
          <span className="hidden text-xs text-text-secondary sm:inline">
            ClimaFi portfolio
          </span>
        </header>
        <div className="mx-auto max-w-[1400px] space-y-5 p-4 sm:p-6 lg:p-8">
          <div>
            <p className="mb-1 text-[11px] font-medium tracking-[.12em] text-brand-hover">
              WORKSPACE
            </p>
            <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
              {info.title}
            </h1>
            <p className="mt-1.5 text-sm text-text-secondary">{info.summary}</p>
          </div>
          {section === "portfolio" && <PortfolioView />}
          {section === "solutions" && <SolutionsView />}
          {section === "financing" && <FinancingView />}
          {section === "tracking" && <TrackingView />}
          {section === "monitoring" && <MonitoringView />}
        </div>
      </main>
    </div>
  );
}

function PortfolioView() {
  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("All industries");
  const industries = [
    "All industries",
    ...new Set(mockSMEs.map((sme) => sme.industry)),
  ];
  const visible = useMemo(
    () =>
      mockSMEs.filter(
        (sme) =>
          (industry === "All industries" || sme.industry === industry) &&
          `${sme.businessName} ${sme.location.district} ${sme.location.city}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [industry, query],
  );
  const assets = mockSMEs.flatMap((sme) => sme.assets);
  const highRisk = mockSMEs.filter((sme) =>
    sme.assets.some((asset) => asset.vulnerability === "High"),
  ).length;

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          title="Businesses"
          value={String(mockSMEs.length)}
          note="Mock SME records"
          icon={<Building2 size={18} />}
        />
        <Kpi
          title="Portfolio assets"
          value={String(assets.length)}
          note={money(assets.reduce((sum, asset) => sum + asset.value, 0))}
          icon={<Wallet size={18} />}
        />
        <Kpi
          title="High vulnerability"
          value={String(highRisk)}
          note="Businesses with at least one high-vulnerability asset"
          icon={<ShieldAlert size={18} />}
        />
        <Kpi
          title="Annual revenue"
          value={money(
            mockSMEs.reduce((sum, sme) => sum + sme.annualRevenue, 0),
          )}
          note="Combined mock SME revenue"
          icon={<TrendingUp size={18} />}
        />
      </div>
      <section className="overflow-hidden rounded-md border border-border bg-surface">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <h2 className="text-base font-medium">Portfolio businesses</h2>
            <p className="mt-1 text-xs text-text-secondary">
              Business, location, financial and asset information from mockSMEs.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative">
              <Search
                size={15}
                className="absolute left-3 top-2.5 text-text-muted"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-9 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-xs outline-none focus:border-brand sm:w-56"
                placeholder="Search businesses"
              />
            </label>
            <select
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
              className="h-9 rounded-md border border-border bg-surface px-3 text-xs text-text-secondary outline-none focus:border-brand"
            >
              {industries.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead className="bg-surface-secondary text-[10px] tracking-wide text-text-muted">
              <tr>
                {[
                  "BUSINESS",
                  "INDUSTRY",
                  "LOCATION",
                  "EMPLOYEES",
                  "ASSETS",
                  "STATUS",
                  "",
                ].map((label) => (
                  <th key={label} className="px-4 py-3 font-medium first:pl-5">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((sme) => {
                const high = sme.assets.some(
                  (asset) => asset.vulnerability === "High",
                );
                return (
                  <tr key={sme.id} className="border-t border-border text-xs">
                    <td className="px-4 py-3 first:pl-5">
                      <Link
                        to={`/portfolio/${sme.id}`}
                        className="font-medium text-text-primary no-underline hover:text-brand-hover"
                      >
                        {sme.businessName}
                      </Link>
                      <small className="mt-1 block text-[11px] text-text-muted">
                        {sme.id} · Est. {sme.establishedYear}
                      </small>
                    </td>
                    <td className="px-4 py-3 text-text-secondary">
                      {sme.industry}
                    </td>
                    <td className="px-4 py-3 text-text-secondary">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} />
                        {sme.location.district}, {sme.location.city}
                      </span>
                    </td>
                    <td className="px-4 py-3">{sme.employeeCount}</td>
                    <td className="px-4 py-3">
                      <span className="font-medium">{sme.assets.length}</span>
                      <small className="ml-1 text-text-muted">
                        ·{" "}
                        {money(
                          sme.assets.reduce(
                            (sum, asset) => sum + asset.value,
                            0,
                          ),
                        )}
                      </small>
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill label={sme.status} />
                    </td>
                    <td className="px-4 py-3">
                      {high && (
                        <span className="rounded bg-[var(--color-risk-high-bg)] px-2 py-1 text-[11px] text-risk-high">
                          High exposure
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!visible.length && (
          <p className="p-6 text-center text-sm text-text-secondary">
            No SMEs match the current filters.
          </p>
        )}
      </section>
      <section className="rounded-md border border-border bg-surface p-4 sm:p-5">
        <h2 className="text-base font-medium">Asset register</h2>
        <p className="mt-1 text-xs text-text-secondary">
          Asset value and vulnerability are shown as defined in the SME
          fixtures.
        </p>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {mockSMEs.flatMap((sme) =>
            sme.assets.map((asset) => (
              <article
                key={`${sme.id}-${asset.name}`}
                className="rounded-md border border-border p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <b className="text-sm font-medium">{asset.name}</b>
                    <Link
                      to={`/portfolio/${sme.id}`}
                      className="mt-1 block text-xs text-text-secondary no-underline hover:text-brand-hover"
                    >
                      {sme.businessName}
                    </Link>
                  </div>
                  <RiskTag value={asset.vulnerability} />
                </div>
                <div className="mt-4 flex justify-between border-t border-border pt-3 text-xs">
                  <span className="text-text-muted">Asset value</span>
                  <b className="font-medium">{money(asset.value)}</b>
                </div>
              </article>
            )),
          )}
        </div>
      </section>
    </>
  );
}

function SolutionsView() {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        <Kpi
          title="Available solutions"
          value={String(mockSolutions.length)}
          note="From mockSolutions"
          icon={<Leaf size={18} />}
        />
        <Kpi
          title="Investment range"
          value={`${money(Math.min(...mockSolutions.map((item) => item.estimatedCost)))} – ${money(Math.max(...mockSolutions.map((item) => item.estimatedCost)))}`}
          note="Estimated one-time cost"
          icon={<Wallet size={18} />}
        />
        <Kpi
          title="Annual loss reduction"
          value={money(
            mockSolutions.reduce(
              (sum, item) => sum + item.expectedLossReduction,
              0,
            ),
          )}
          note="Combined illustrative estimates"
          icon={<ShieldCheck size={18} />}
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {mockSolutions.map((solution) => (
          <article
            key={solution.id}
            className="rounded-md border border-border bg-surface p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-medium tracking-wide text-brand-hover">
                  {solution.category}
                </span>
                <h2 className="mt-1 text-base font-medium">{solution.name}</h2>
              </div>
              <StatusPill label={`${solution.effectiveness} effectiveness`} />
            </div>
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              {solution.description}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 rounded-md bg-surface-secondary p-3 sm:grid-cols-3">
              <MiniFact
                label="Estimated cost"
                value={money(solution.estimatedCost)}
              />
              <MiniFact
                label="Annual maintenance"
                value={money(solution.annualMaintenanceCost)}
              />
              <MiniFact
                label="Expected loss reduction"
                value={money(solution.expectedLossReduction)}
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-text-secondary">
                Implementation:{" "}
                <b className="font-medium text-text-primary">
                  {solution.implementationDuration.replace("â€“", "-")}
                </b>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {solution.suitableFor.map((sector) => (
                  <span
                    key={sector}
                    className="rounded bg-brand-light px-2 py-1 text-[11px] text-brand-hover"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function FinancingView() {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        <Kpi
          title="Assessments"
          value={String(mockAssessments.length)}
          note="Financing assessment records"
          icon={<FileText size={18} />}
        />
        <Kpi
          title="Financing requested"
          value={money(
            mockAssessments.reduce(
              (sum, item) => sum + item.financingRequired,
              0,
            ),
          )}
          note="Across available assessments"
          icon={<Wallet size={18} />}
        />
        <Kpi
          title="Pending review"
          value={String(
            mockAssessments.filter((item) => item.status === "Pending Review")
              .length,
          )}
          note="Assessment status from mock data"
          icon={<Activity size={18} />}
        />
      </div>
      <section className="overflow-hidden rounded-md border border-border bg-surface">
        <div className="border-b border-border p-5">
          <h2 className="text-base font-medium">
            Financing assessment register
          </h2>
          <p className="mt-1 text-xs text-text-secondary">
            Terms and return metrics from mockAssessments.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead className="bg-surface-secondary text-[10px] tracking-wide text-text-muted">
              <tr>
                {[
                  "ASSESSMENT",
                  "BUSINESS",
                  "STATUS",
                  "INVESTMENT",
                  "FINANCING",
                  "ROI",
                  "DSCR AFTER",
                ].map((value) => (
                  <th key={value} className="px-4 py-3 font-medium first:pl-5">
                    {value}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockAssessments.map((item) => {
                const sme = mockSMEs.find((record) => record.id === item.smeId);
                return (
                  <tr key={item.id} className="border-t border-border">
                    <td className="px-4 py-4 pl-5 font-medium">
                      {item.id}
                      <small className="mt-1 block font-normal text-text-muted">
                        {item.createdAt}
                      </small>
                    </td>
                    <td className="px-4 py-4">
                      {sme?.businessName ?? item.smeName}
                    </td>
                    <td className="px-4 py-4">
                      <StatusPill label={item.status} />
                    </td>
                    <td className="px-4 py-4">{money(item.investmentCost)}</td>
                    <td className="px-4 py-4 font-medium">
                      {money(item.financingRequired)}
                    </td>
                    <td className="px-4 py-4">{item.roi}%</td>
                    <td className="px-4 py-4">{item.dscrAfter.toFixed(2)}×</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <section className="rounded-md border border-border bg-surface p-5">
        <h2 className="text-base font-medium">Selected adaptation</h2>
        {mockAssessments.map((item) => {
          const solution = mockSolutions.find(
            (record) => record.id === item.selectedSolutionId,
          );
          return (
            <div
              key={item.id}
              className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md bg-surface-secondary p-4"
            >
              <div>
                <b className="text-sm font-medium">
                  {solution?.name ?? "No solution selected"}
                </b>
                <p className="mt-1 text-xs text-text-secondary">
                  Linked to assessment {item.id}
                </p>
              </div>
              {solution && (
                <span className="text-sm font-medium">
                  {money(solution.estimatedCost)}
                </span>
              )}
            </div>
          );
        })}
      </section>
    </>
  );
}

function TrackingView() {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        <Kpi
          title="Tracked records"
          value={String(mockAssessments.length)}
          note="Existing mock assessment records"
          icon={<ClipboardCheckIcon />}
        />
        <Kpi
          title="Pending review"
          value={String(
            mockAssessments.filter((item) => item.status === "Pending Review")
              .length,
          )}
          note="Status as recorded"
          icon={<Activity size={18} />}
        />
        <Kpi
          title="Financing linked"
          value={money(
            mockAssessments.reduce(
              (sum, item) => sum + item.financingRequired,
              0,
            ),
          )}
          note="Recorded requested amount"
          icon={<Wallet size={18} />}
        />
      </div>
      <section className="rounded-md border border-border bg-surface p-5">
        <h2 className="text-base font-medium">Assessment & project records</h2>
        <p className="mt-1 text-xs text-text-secondary">
          The current mock data contains assessment status and selected
          solution, but no implementation milestones.
        </p>
        <div className="mt-4 space-y-3">
          {mockAssessments.map((item) => {
            const solution = mockSolutions.find(
              (record) => record.id === item.selectedSolutionId,
            );
            const sme = mockSMEs.find((record) => record.id === item.smeId);
            return (
              <article
                key={item.id}
                className="rounded-md border border-border p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-text-muted">
                      {item.id} · {item.createdAt}
                    </span>
                    <h3 className="mt-1 text-sm font-medium">
                      {sme?.businessName ?? item.smeName}
                    </h3>
                  </div>
                  <StatusPill label={item.status} />
                </div>
                <div className="mt-4 grid gap-3 border-t border-border pt-3 sm:grid-cols-3">
                  <MiniFact
                    label="Selected solution"
                    value={solution?.name ?? "Not recorded"}
                  />
                  <MiniFact
                    label="Investment cost"
                    value={money(item.investmentCost)}
                  />
                  <MiniFact
                    label="Financing required"
                    value={money(item.financingRequired)}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <p className="text-xs leading-5 text-text-muted">
        No delivery dates or milestone completion are included in the fixtures,
        so this view does not infer project progress.
      </p>
    </>
  );
}

function MonitoringView() {
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          title="Overall climate risk"
          value={mockRisk.overallRisk}
          note={`Risk score ${mockRisk.riskScore} / 100`}
          icon={<ShieldAlert size={18} />}
        />
        <Kpi
          title="Hazard monitored"
          value={mockRisk.hazard.type}
          note={`${mockRisk.hazard.exposureLevel} exposure`}
          icon={<CloudRain size={18} />}
        />
        <Kpi
          title="Vulnerability"
          value={mockRisk.vulnerability.level}
          note={`${mockRisk.vulnerability.affectedAssets.length} affected assets`}
          icon={<Building2 size={18} />}
        />
        <Kpi
          title="Data confidence"
          value={mockRisk.confidence}
          note={`Last assessed ${mockRisk.lastAssessed}`}
          icon={<Activity size={18} />}
        />
      </div>
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-md border border-border bg-surface p-5">
          <h2 className="text-base font-medium">Climate hazard indicators</h2>
          <p className="mt-1 text-xs text-text-secondary">
            Sample location risk attributes from mockRisk.
          </p>
          <div className="mt-4 divide-y divide-border">
            {[
              ["Hazard type", mockRisk.hazard.type],
              ["Exposure level", mockRisk.hazard.exposureLevel],
              [
                "Estimated flood depth",
                `${mockRisk.hazard.estimatedFloodDepth} m`,
              ],
              ["Estimated duration", mockRisk.hazard.estimatedDuration],
              ["Frequency", mockRisk.hazard.frequency],
              [
                "Business interruption",
                mockRisk.vulnerability.businessInterruption,
              ],
              [
                "Recovery difficulty",
                mockRisk.vulnerability.recoveryDifficulty,
              ],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-3 py-3 text-xs"
              >
                <span className="text-text-secondary">{label}</span>
                <b className="text-right font-medium">{value}</b>
              </div>
            ))}
          </div>
        </article>
        <article className="rounded-md border border-border bg-surface p-5">
          <h2 className="text-base font-medium">Risk factor monitoring</h2>
          <p className="mt-1 text-xs text-text-secondary">
            Qualitative factor ratings and their explanations.
          </p>
          <div className="mt-4 space-y-3">
            {mockRisk.factors.map((factor) => (
              <div
                key={factor.name}
                className="rounded-md bg-surface-secondary p-3"
              >
                <div className="flex justify-between gap-3">
                  <b className="text-xs font-medium">{factor.name}</b>
                  <RiskTag value={factor.level} />
                </div>
                <p className="mt-1.5 text-xs leading-5 text-text-secondary">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>
        </article>
      </section>
      <section className="rounded-md border border-border bg-surface p-5">
        <h2 className="text-base font-medium">Potential impacts</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <MiniFact
            label="Potential annual loss"
            value={money(mockRisk.estimatedImpact.potentialAnnualLoss)}
          />
          <MiniFact
            label="Potential asset damage"
            value={money(mockRisk.estimatedImpact.potentialAssetDamage)}
          />
          <MiniFact
            label="Operational disruption"
            value={mockRisk.estimatedImpact.operationalDisruption}
          />
        </div>
        <div className="mt-4 border-t border-border pt-4">
          <p className="text-xs text-text-muted">Data sources</p>
          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {mockRisk.dataSources.map((source) => (
              <li
                key={source}
                className="list-inside list-disc text-xs text-text-secondary"
              >
                {source}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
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
      <b className="mt-3 block text-xl font-medium tracking-tight">{value}</b>
      <p className="mt-1 text-[11px] text-text-muted">{note}</p>
    </article>
  );
}
function MiniFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-text-muted">{label}</p>
      <b className="mt-1 block text-sm font-medium">{value}</b>
    </div>
  );
}
function StatusPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded bg-surface-secondary px-2 py-1 text-[11px] text-text-secondary">
      <i className="size-1.5 rounded-full bg-brand" />
      {label}
    </span>
  );
}
function RiskTag({ value }: { value: string }) {
  const high = value === "High" || value === "Critical";
  return (
    <span
      className={`rounded px-2 py-1 text-[11px] ${high ? "bg-[var(--color-risk-high-bg)] text-risk-high" : "bg-surface text-text-secondary"}`}
    >
      {value}
    </span>
  );
}
function ClipboardCheckIcon() {
  return <CheckCircle2 size={18} />;
}
