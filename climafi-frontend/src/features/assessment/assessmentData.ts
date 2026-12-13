import { mockAssessments } from "../../data/mockAssessments";
import { mockRisk } from "../../data/mockRisk";
import { mockSMEs } from "../../data/mockSMEs";

// Adapt the repository fixtures to the view model used by the assessment flow.
export type RiskLevel = "Low" | "Moderate" | "High" | "Critical";
export type Assessment = {
  id: string; smeId?: string; business: string; industry: string; location: string; asset: string;
  assetValue: number; hazard: string; exposure: number | null; vulnerability: number | null;
  status?: "Completed" | "Pending Review";
  businessDescription?: string;
  keyAssets?: string;
  factors?: { name: string; level: string; description: string }[];
  climateProfile?: typeof mockRisk;
  score: number; level: RiskLevel; date: string;
};
export const initialAssessments: Assessment[] = mockAssessments.map((item) => {
  const sme = mockSMEs.find((candidate) => candidate.id === item.smeId);
  const asset = sme?.assets[0];
  return {
    id: item.id,
    smeId: item.smeId,
    business: item.smeName,
    industry: sme?.industry ?? "Not specified",
    location: sme ? `${sme.location.district}, ${sme.location.city}` : "Not specified",
    asset: asset?.name ?? "Not specified",
    assetValue: asset?.value ?? 0,
    hazard: mockRisk.hazard.type,
    exposure: null,
    vulnerability: null,
    factors: mockRisk.factors,
    climateProfile: mockRisk,
    score: item.riskScore,
    level: item.riskLevel as RiskLevel,
    date: item.createdAt,
    status: item.status as Assessment["status"],
  };
});

// Bands are explicit so the fixture score of 78 remains aligned with its High label.
export const levelForScore = (score: number): RiskLevel =>
  score >= 85 ? "Critical" : score >= 55 ? "High" : score >= 30 ? "Moderate" : "Low";

// Deterministic, transparent weighted index. No generative model participates in scoring.
export function calculateRisk(exposure: number, vulnerability: number) {
  const score = Math.round(exposure * 0.6 + vulnerability * 0.4);
  return { score, level: levelForScore(score) };
}
export const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value);
