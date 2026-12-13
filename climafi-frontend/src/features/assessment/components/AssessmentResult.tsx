import {
  ArrowRight,
  Check,
  CloudRain,
  MapPin,
  ShieldCheck,
  Waves,
} from "lucide-react";
import { money, type Assessment } from "../assessmentData";
import { RiskBadge } from "./AssessmentFormControls";

type Props = { item: Assessment; onDashboard: () => void; onNew: () => void };

export default function AssessmentResult({ item, onDashboard, onNew }: Props) {
  const climate = item.climateProfile;
  const factors = climate?.factors ?? item.factors ?? [];
  const facts = [
    ["Business", item.business],
    ["Industry", item.industry],
    ["Business location", item.location],
    ["Assessed asset", item.asset],
    ["Asset value", money(item.assetValue)],
    ...(item.keyAssets ? [["Other key assets", item.keyAssets]] : []),
    ...(item.businessDescription ? [["Business description", item.businessDescription]] : []),
    ...(item.exposure !== null ? [["Exposure index", `${item.exposure} / 100`]] : []),
    ...(item.vulnerability !== null ? [["Vulnerability index", `${item.vulnerability} / 100`]] : []),
    ...(item.status ? [["Review status", item.status]] : []),
    ["Assessment date", formatDate(item.date)],
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-md border border-border bg-[var(--color-risk-low-bg)] p-4">
        <span className="grid size-9 place-items-center rounded-full bg-surface text-risk-low">
          <Check size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <b className="text-sm font-medium">Assessment details</b>
          <p className="mt-0.5 text-xs text-text-secondary">
            Reference {item.id} · assessed {formatDate(item.date)}
          </p>
        </div>
        <button
          onClick={onDashboard}
          className="text-xs text-text-secondary hover:text-text-primary"
        >
          Back to dashboard
        </button>
      </div>

      <section className="grid gap-4 lg:grid-cols-[.7fr_1.3fr]">
        <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
          <p className="text-xs font-medium tracking-wide text-text-muted">
            OVERALL CLIMATE RISK
          </p>
          <div className="mt-3 flex items-baseline gap-1">
            <b className="text-5xl font-medium tracking-tight">{item.score}</b>
            <span className="text-sm text-text-muted">/ 100</span>
          </div>
          <div className="mt-3">
            <RiskBadge level={item.level} />
          </div>
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-secondary">
            <div
              className="h-full rounded-full bg-brand"
              style={{ width: `${item.score}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-text-muted">
            <span>Lower risk</span>
            <span>Higher risk</span>
          </div>
          <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-text-secondary">
            {climate
              ? "Score and risk level are taken from the linked mock climate risk assessment."
              : "Score is calculated deterministically from the exposure and vulnerability indices entered for this assessment (60% and 40%)."}
          </p>
        </article>
        <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
          <SectionHeading
            icon={<MapPin size={16} />}
            title="Business & assessed asset"
          />
          <dl className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
            {facts.map(([label, value]) => (
              <div className="min-w-0" key={label}>
                <dt className="text-xs text-text-muted">{label}</dt>
                <dd className="mt-1 break-words text-sm font-medium text-text-primary">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </article>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
          <SectionHeading
            icon={<Waves size={17} />}
            title="Climate hazard exposure"
          />
          <div className="mt-4 flex items-center justify-between gap-3 border-b border-border pb-3">
            <div>
              <p className="text-xs text-text-muted">Assessed hazard</p>
              <b className="mt-1 block text-base font-medium">{item.hazard}</b>
            </div>
            <RiskBadge
              level={
                (climate?.overallRisk as Assessment["level"]) ?? item.level
              }
            />
          </div>
          {climate ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                ["Exposure level", climate.hazard.exposureLevel],
                [
                  "Estimated flood depth",
                  `${climate.hazard.estimatedFloodDepth} m`,
                ],
                ["Estimated event duration", climate.hazard.estimatedDuration],
                ["Exposure frequency", climate.hazard.frequency],
              ].map(([label, value]) => (
                <DetailFact key={label} label={label} value={value} />
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-md bg-surface-secondary p-4">
              <p className="text-xs text-text-muted">
                User-entered assessment index
              </p>
              <b className="mt-1 block text-sm font-medium">
                {item.exposure ?? "Not provided"}
                {item.exposure !== null && "/100"}
              </b>
              <p className="mt-2 text-xs leading-5 text-text-secondary">
                No location-linked climate dataset is attached to this
                assessment. See the assessment form’s climate reference for the
                available illustrative sample.
              </p>
            </div>
          )}
        </article>

        <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
          <SectionHeading
            icon={<ShieldCheck size={17} />}
            title="Business & asset vulnerability"
          />
          {climate ? (
            <>
              <div className="mt-4">
                <p className="text-xs text-text-muted">Vulnerability level</p>
                <div className="mt-1.5">
                  <RiskBadge
                    level={climate.vulnerability.level as Assessment["level"]}
                  />
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <DetailFact
                  label="Business interruption"
                  value={climate.vulnerability.businessInterruption}
                />
                <DetailFact
                  label="Recovery difficulty"
                  value={climate.vulnerability.recoveryDifficulty}
                />
              </div>
              <div className="mt-4">
                <p className="text-xs text-text-muted">Affected assets</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {climate.vulnerability.affectedAssets.map((asset) => (
                    <span
                      key={asset}
                      className="rounded-md bg-surface-secondary px-2.5 py-1.5 text-xs text-text-secondary"
                    >
                      {asset}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="mt-4 rounded-md bg-surface-secondary p-4">
              <p className="text-xs text-text-muted">
                User-entered vulnerability index
              </p>
              <b className="mt-1 block text-sm font-medium">
                {item.vulnerability ?? "Not provided"}
                {item.vulnerability !== null && "/100"}
              </b>
              <p className="mt-2 text-xs leading-5 text-text-secondary">
                No asset-specific vulnerability profile is linked to this
                assessment beyond the submitted index.
              </p>
            </div>
          )}
        </article>
      </section>

      {climate && (
        <section className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
          <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
            <SectionHeading
              icon={<CloudRain size={17} />}
              title="Estimated climate impact"
            />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <DetailFact
                label="Potential annual loss"
                value={money(climate.estimatedImpact.potentialAnnualLoss)}
              />
              <DetailFact
                label="Potential asset damage"
                value={money(climate.estimatedImpact.potentialAssetDamage)}
              />
              <div className="sm:col-span-2">
                <DetailFact
                  label="Operational disruption"
                  value={climate.estimatedImpact.operationalDisruption}
                />
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-text-muted">
              Illustrative impact estimates from the linked mock risk record.
            </p>
          </article>
          <article className="rounded-md border border-border bg-surface p-5 sm:p-6">
            <SectionHeading
              icon={<ShieldCheck size={17} />}
              title="Risk drivers"
            />
            <div className="mt-3 divide-y divide-border">
              {factors.map((factor) => (
                <div
                  key={factor.name}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5"
                >
                  <div>
                    <b className="text-sm font-medium">{factor.name}</b>
                    <p className="mt-1 text-xs leading-5 text-text-secondary">
                      {factor.description}
                    </p>
                  </div>
                  <span className="w-fit shrink-0 rounded bg-surface-secondary px-2 py-1 text-xs text-text-secondary">
                    {factor.level}
                  </span>
                </div>
              ))}
            </div>
          </article>
        </section>
      )}

      {climate && (
        <section className="rounded-md border border-border bg-surface p-5 sm:p-6">
          <SectionHeading
            icon={<CloudRain size={17} />}
            title="Data quality & sources"
          />
          <div className="mt-4 grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <p className="text-xs text-text-muted">Data sources</p>
              <ul className="mt-2 space-y-1.5">
                {climate.dataSources.map((source) => (
                  <li
                    key={source}
                    className="list-inside list-disc text-xs text-text-secondary"
                  >
                    {source}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4 rounded-md bg-surface-secondary p-3 md:min-w-64">
              <DetailFact label="Confidence" value={climate.confidence} />
              <DetailFact
                label="Risk record last assessed"
                value={formatDate(climate.lastAssessed)}
              />
            </div>
          </div>
        </section>
      )}

      <div className="flex justify-end gap-2">
        <button
          onClick={onNew}
          className="rounded-md border border-border bg-surface px-4 py-2.5 text-xs font-medium hover:bg-surface-secondary"
        >
          Create another
        </button>
        <button
          onClick={onDashboard}
          className="inline-flex items-center gap-2 rounded-md bg-text-primary px-4 py-2.5 text-xs font-medium text-text-inverse hover:bg-text-secondary"
        >
          Done <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

function SectionHeading({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <h2 className="flex items-center gap-2 text-sm font-medium">
      {" "}
      <span className="text-brand-hover">{icon}</span>
      {title}
    </h2>
  );
}

function DetailFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-text-muted">{label}</p>
      <p className="mt-1 text-sm font-medium text-text-primary">{value}</p>
    </div>
  );
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
