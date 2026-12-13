import { mockAssessments } from "../../data/mockAssessments";
import { mockFinancials } from "../../data/mockFinancials";
import { mockRisk } from "../../data/mockRisk";
import { mockSMEs } from "../../data/mockSMEs";
import { mockSolutions } from "../../data/mockSolutions";
import { calculateSimulation } from "../financial-simulation/financialSimulation";

export type FinancingReport = {
  id: string;
  assessmentId: string;
  smeId: string;
  business: string;
  industry: string;
  solutionName: string;
  solutionId: string;
  investmentCost: number;
  financingRequested: number;
  ownCapital: number;
  roi: number;
  dscr: number;
  status: string;
  updatedAt: string;
  hazard: string;
  riskLevel: string;
  annualAvoidedLosses: number;
  annualMaintenance: number;
  annualNetBenefit: number;
  newAnnualDebtService: number;
  totalAnnualDebtService: number;
  annualCashFlowAfterBenefit: number;
  interestRate: number;
  termYears: number;
  implementationDuration: string;
  assetValue: number;
  evidence: string[];
};

// Adapt the linked fixtures into report view models. No report records or metrics are invented here.
export const financingReports: FinancingReport[] = mockAssessments.flatMap((record) => {
  const sme = mockSMEs.find((item) => item.id === record.smeId);
  const solution = mockSolutions.find((item) => item.id === record.selectedSolutionId);
  if (!sme || !solution || record.smeId !== mockFinancials.smeId) return [];
  const result = calculateSimulation({
    smeId: sme.id,
    solutionId: solution.id,
    investmentCost: record.investmentCost,
    loanAmount: record.financingRequired,
    annualInterestRate: mockFinancials.assumptions.loanInterestRate,
    loanTermYears: mockFinancials.assumptions.loanTermYears,
    annualAvoidedLosses: mockFinancials.assumptions.annualAvoidedLoss,
  }, sme, solution, mockFinancials.existingFinancials.annualOperatingCashFlow);
  return [{
    id: record.id,
    assessmentId: record.id,
    smeId: sme.id,
    business: sme.businessName,
    industry: sme.industry,
    solutionName: solution.name,
    solutionId: solution.id,
    investmentCost: record.investmentCost,
    financingRequested: record.financingRequired,
    ownCapital: record.ownCapital,
    roi: record.roi,
    dscr: record.dscrAfter,
    status: record.status,
    updatedAt: record.createdAt,
    hazard: mockRisk.hazard.type,
    riskLevel: record.riskLevel,
    annualAvoidedLosses: mockFinancials.assumptions.annualAvoidedLoss,
    annualMaintenance: solution.annualMaintenanceCost,
    annualNetBenefit: result.annualNetBenefit,
    newAnnualDebtService: result.annualDebtService,
    totalAnnualDebtService: sme.existingAnnualDebtService + result.annualDebtService,
    annualCashFlowAfterBenefit: mockFinancials.existingFinancials.annualOperatingCashFlow + result.annualNetBenefit,
    interestRate: mockFinancials.assumptions.loanInterestRate,
    termYears: mockFinancials.assumptions.loanTermYears,
    implementationDuration: solution.implementationDuration,
    assetValue: sme.assets.reduce((sum, asset) => sum + asset.value, 0),
    evidence: ["Financing assessment record", "SME profile and asset register", "Climate risk assessment summary", "Selected adaptation solution", "Illustrative financial assumptions"],
  }];
});

export const formatVnd = (amount: number) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(amount);
export const formatReportDate = (date: string) => new Date(`${date}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
