import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CloudRain,
  MapPin,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { mockAssessments } from "../data/mockAssessments";
import { mockRisk } from "../data/mockRisk";
import { mockSMEs } from "../data/mockSMEs";
import { money } from "../features/assessment/assessmentData";

export default function SMEDetailPage() {
  const { id } = useParams();
  const sme = mockSMEs.find((item) => item.id === id);

  if (!sme)
    return (
      <Shell>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-sm text-text-secondary no-underline"
        >
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
        <div className="mt-5 rounded-md border border-border bg-surface p-6">
          <h1 className="text-lg font-medium">SME not found</h1>
          <p className="mt-2 text-sm text-text-secondary">
            No business matches this portfolio record.
          </p>
        </div>
      </Shell>
    );

  const assessment = mockAssessments.find((item) => item.smeId === sme.id);
  const climate = mockRisk.smeId === sme.id ? mockRisk : null;
  const assetValue = sme.assets.reduce((sum, asset) => sum + asset.value, 0);

  return (
    <Shell>
      <Link
        to="/portfolio"
        className="mb-5 inline-flex items-center gap-2 text-xs text-text-secondary no-underline hover:text-brand-hover"
      >
        <ArrowLeft size={15} />
        Back to SME portfolio
      </Link>
      <section className="rounded-md border border-border bg-surface p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-md bg-brand-light text-brand-hover">
              <Building2 size={21} />
            </span>
            <div>
              <p className="text-[11px] font-medium tracking-wide text-text-muted">
                {sme.id} · ESTABLISHED {sme.establishedYear}
              </p>
              <h1 className="mt-1 text-xl font-medium tracking-tight sm:text-2xl">
                {sme.businessName}
              </h1>
              <p className="mt-1 text-sm text-text-secondary">{sme.industry}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill label={sme.status} />
            <Link
              to="/assessments/new"
              className="inline-flex items-center gap-2 rounded-md bg-text-primary px-3.5 py-2.5 text-xs font-medium text-text-inverse no-underline hover:bg-text-secondary"
            >
              New assessment <ArrowRight size={14} />
            </Link>
          </div>
        </div>
        <p className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-sm text-text-secondary">
          <MapPin size={15} className="text-brand" />
          {sme.location.address}, {sme.location.district}, {sme.location.city},{" "}
          {sme.location.country}
        </p>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi
          title="Annual revenue"
          value={money(sme.annualRevenue)}
          icon={<Wallet size={17} />}
        />
        <Kpi
          title="Employees"
          value={String(sme.employeeCount)}
          icon={<Users size={17} />}
        />
        <Kpi
          title="Total asset value"
          value={money(assetValue)}
          icon={<Building2 size={17} />}
        />
        <Kpi
          title="Previous flood damage"
          value={money(sme.previousFloodDamage)}
          icon={<CloudRain size={17} />}
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.15fr_.85fr]">
        <article className="overflow-hidden rounded-md border border-border bg-surface">
          <div className="p-5">
            <h2 className="text-base font-medium">Business assets</h2>
            <p className="mt-1 text-xs text-text-secondary">
              Asset value and vulnerability as provided in the SME profile.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-left text-xs">
              <thead className="bg-surface-secondary text-[10px] tracking-wide text-text-muted">
                <tr>
                  <th className="px-5 py-3 font-medium">ASSET</th>
                  <th className="px-4 py-3 font-medium">VULNERABILITY</th>
                  <th className="px-5 py-3 text-right font-medium">VALUE</th>
                </tr>
              </thead>
              <tbody>
                {sme.assets.map((asset) => (
                  <tr key={asset.name} className="border-t border-border">
                    <td className="px-5 py-4 font-medium">{asset.name}</td>
                    <td className="px-4 py-4">
                      <RiskTag level={asset.vulnerability} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      {money(asset.value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
        <article className="rounded-md border border-border bg-surface p-5">
          <h2 className="text-base font-medium">Financial profile</h2>
          <p className="mt-1 text-xs text-text-secondary">
            Values recorded in the mock SME profile.
          </p>
          <dl className="mt-4 divide-y divide-border">
            {[
              ["Annual revenue", money(sme.annualRevenue)],
              ["Annual operating cost", money(sme.annualOperatingCost)],
              ["Existing debt", money(sme.existingDebt)],
              ["Annual debt service", money(sme.existingAnnualDebtService)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-3 py-3 text-xs"
              >
                <dt className="text-text-secondary">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </section>

      {assessment ? (
        <section className="grid gap-4 xl:grid-cols-2">
          <article className="rounded-md border border-border bg-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-medium">Climate assessment</h2>
                <p className="mt-1 text-xs text-text-secondary">
                  Assessment {assessment.id} · {assessment.createdAt}
                </p>
              </div>
              <RiskTag level={assessment.riskLevel} />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Kpi
                title="Risk score"
                value={`${assessment.riskScore} / 100`}
                icon={<ShieldCheck size={17} />}
              />
              <Kpi
                title="Status"
                value={assessment.status}
                icon={<ShieldCheck size={17} />}
              />
            </div>
            <Link
              to={`/assessments/${assessment.id}`}
              className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand-hover no-underline"
            >
              View assessment details <ArrowRight size={14} />
            </Link>
          </article>
          {climate ? (
            <article className="rounded-md border border-border bg-surface p-5">
              <h2 className="text-base font-medium">
                Climate exposure summary
              </h2>
              <p className="mt-1 text-xs text-text-secondary">
                Linked risk fixture · confidence {climate.confidence}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <Fact label="Hazard" value={climate.hazard.type} />
                <Fact label="Exposure" value={climate.hazard.exposureLevel} />
                <Fact
                  label="Flood depth"
                  value={`${climate.hazard.estimatedFloodDepth} m`}
                />
                <Fact label="Frequency" value={climate.hazard.frequency} />
                <Fact
                  label="Potential annual loss"
                  value={money(climate.estimatedImpact.potentialAnnualLoss)}
                />
                <Fact
                  label="Operational disruption"
                  value={climate.estimatedImpact.operationalDisruption}
                />
              </div>
              <p className="mt-4 border-t border-border pt-3 text-[11px] leading-5 text-text-muted">
                Illustrative climate risk data from mockRisk for this SME.
              </p>
            </article>
          ) : (
            <div className="rounded-md border border-border bg-surface p-5">
              <h2 className="text-base font-medium">Climate assessment</h2>
              <p className="mt-2 text-sm text-text-secondary">
                No assessment or climate risk profile is linked to this SME in
                the current mock data.
              </p>
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-md border border-border bg-surface p-5">
          <h2 className="text-base font-medium">Climate assessment</h2>
          <p className="mt-2 text-sm text-text-secondary">
            No assessment is linked to this SME in the current mock data.
          </p>
          <Link
            to="/assessments/new"
            className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand-hover no-underline"
          >
            Start an assessment <ArrowRight size={14} />
          </Link>
        </section>
      )}
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-secondary text-text-primary">
      <DashboardSidebar active="portfolio" />
      <main className="min-w-0 px-4 pb-8 pt-20 md:ml-60 md:px-8 md:pt-8">
        <div className="mx-auto max-w-[1300px]">{children}</div>
      </main>
    </div>
  );
}
function Kpi({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <article className="rounded-md border border-border bg-surface p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-text-secondary">{title}</span>
        <span className="grid size-8 place-items-center rounded-md bg-brand-light text-brand-hover">
          {icon}
        </span>
      </div>
      <b className="mt-3 block break-words text-lg font-medium">{value}</b>
    </article>
  );
}
function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block text-xs text-text-muted">{label}</span>
      <b className="mt-1 block text-xs font-medium">{value}</b>
    </div>
  );
}
function StatusPill({ label }: { label: string }) {
  return (
    <span className="rounded bg-surface-secondary px-2.5 py-1.5 text-xs text-text-secondary">
      {label}
    </span>
  );
}
function RiskTag({ level }: { level: string }) {
  const high = level === "High" || level === "Critical";
  return (
    <span
      className={`inline-flex rounded px-2 py-1 text-[11px] ${high ? "bg-[var(--color-risk-high-bg)] text-risk-high" : "bg-surface-secondary text-text-secondary"}`}
    >
      {level}
    </span>
  );
}
