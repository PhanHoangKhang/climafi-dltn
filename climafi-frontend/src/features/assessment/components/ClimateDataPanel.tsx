import { Activity, CloudRain, MapPin, ShieldAlert, Waves } from "lucide-react";
import { mockRisk } from "../../../data/mockRisk";
import { selectedSME } from "../../../data/mockSMEs";
import { money } from "../assessmentData";

export default function ClimateDataPanel({
  enteredLocation,
  hazard = "Flood",
}: {
  enteredLocation: string;
  hazard?: string;
}) {
  const sourceLocation = `${selectedSME.location.district}, ${selectedSME.location.city}`;
  const locationMatches =
    enteredLocation
      .toLowerCase()
      .includes(selectedSME.location.district.toLowerCase()) ||
    enteredLocation
      .toLowerCase()
      .includes(selectedSME.location.city.toLowerCase());

  return (
    <section className="rounded-md border border-border bg-surface p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium tracking-wide text-brand-hover">
            CLIMATE DATA REFERENCE
          </p>
          <h2 className="mt-1 text-base font-medium">
            {hazard} exposure reference
          </h2>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs text-risk-high"
          style={{ backgroundColor: "var(--color-risk-high-bg)" }}
        >
          <i className="size-1.5 rounded-full bg-current" />
          Flood reference: {mockRisk.overallRisk}
        </span>
      </div>

      {hazard !== "Flood" && (
        <p className="mt-3 rounded-md border border-border bg-surface-secondary p-3 text-xs leading-5 text-text-secondary">
          The available mock climate dataset covers flood exposure only. No {hazard.toLowerCase()} measurements are available for this assessment, so the flood values below are shown as a separate reference and are not used in its score.
        </p>
      )}
      <div className="mt-3 flex items-start gap-2 rounded-md border border-border bg-surface-secondary p-3 text-xs leading-5 text-text-secondary">
        <MapPin size={15} className="mt-0.5 shrink-0 text-brand" />
        <span>
          Reference location:{" "}
          <b className="font-medium text-text-primary">{sourceLocation}</b>.{" "}
          {locationMatches
            ? "This matches the entered portfolio location."
            : "This sample is not location-matched to the location you entered."}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-2">
        <DataPoint
          icon={<Waves size={15} />}
          label="Exposure level"
          value={mockRisk.hazard.exposureLevel}
        />
        <DataPoint
          icon={<CloudRain size={15} />}
          label="Flood depth"
          value={`${mockRisk.hazard.estimatedFloodDepth} m`}
        />
        <DataPoint
          icon={<Activity size={15} />}
          label="Event duration"
          value={mockRisk.hazard.estimatedDuration}
        />
        <DataPoint
          icon={<Activity size={15} />}
          label="Frequency"
          value={mockRisk.hazard.frequency}
        />
      </div>

      <div className="mt-4 border-t border-border pt-4">
        <h3 className="text-xs font-medium">Business vulnerability</h3>
        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          <span className="rounded bg-[var(--color-risk-high-bg)] px-2 py-1 text-risk-high">
            {mockRisk.vulnerability.level} vulnerability
          </span>
          <span className="rounded bg-surface-secondary px-2 py-1 text-text-secondary">
            Interruption: {mockRisk.vulnerability.businessInterruption}
          </span>
          <span className="rounded bg-surface-secondary px-2 py-1 text-text-secondary">
            Recovery: {mockRisk.vulnerability.recoveryDifficulty}
          </span>
        </div>
        <p className="mt-2 text-xs leading-5 text-text-secondary">
          Affected assets: {mockRisk.vulnerability.affectedAssets.join(", ")}.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4">
        <DataPoint
          icon={<ShieldAlert size={15} />}
          label="Potential annual loss"
          value={money(mockRisk.estimatedImpact.potentialAnnualLoss)}
        />
        <DataPoint
          icon={<Activity size={15} />}
          label="Potential asset damage"
          value={money(mockRisk.estimatedImpact.potentialAssetDamage)}
        />
        <div className="col-span-2">
          <DataPoint
            icon={<Activity size={15} />}
            label="Operational disruption"
            value={mockRisk.estimatedImpact.operationalDisruption}
          />
        </div>
      </div>

      <details className="mt-4 border-t border-border pt-3">
        <summary className="cursor-pointer text-xs font-medium text-text-secondary">
          Risk factors, sources & confidence
        </summary>
        <div className="mt-3 space-y-3">
          {mockRisk.factors.map((factor) => (
            <div key={factor.name} className="text-xs">
              <div className="flex justify-between gap-3">
                <b className="font-medium">{factor.name}</b>
                <span className="text-text-secondary">{factor.level}</span>
              </div>
              <p className="mt-1 leading-5 text-text-secondary">
                {factor.description}
              </p>
            </div>
          ))}
          <div className="rounded-md bg-surface-secondary p-3 text-xs leading-5 text-text-secondary">
            <p>
              <b className="font-medium text-text-primary">Data sources</b>
            </p>
            <ul className="ml-4 list-disc">
              {mockRisk.dataSources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
            <p className="mt-2">
              Confidence: {mockRisk.confidence} · Last assessed:{" "}
              {mockRisk.lastAssessed}
            </p>
          </div>
        </div>
      </details>

      <p className="mt-3 text-[11px] leading-5 text-text-muted">
        These are illustrative mock values. The risk score for this reference
        assessment is {mockRisk.riskScore} ({mockRisk.overallRisk}); the new
        assessment score below is calculated only from the exposure and
        vulnerability inputs you set.
      </p>
    </section>
  );
}

function DataPoint({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0 rounded-md bg-surface-secondary p-2.5">
      <span className="flex items-center gap-1.5 text-[11px] text-text-muted">
        {icon}
        {label}
      </span>
      <b className="mt-1 block text-xs font-medium text-text-primary">
        {value}
      </b>
    </div>
  );
}
