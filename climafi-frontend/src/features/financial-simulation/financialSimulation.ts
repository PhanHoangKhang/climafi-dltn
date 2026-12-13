import type { SME } from "../../data/mockSMEs";
import type { AdaptationSolution } from "../../data/mockSolutions";

export type SimulationInputs = {
  smeId: string;
  solutionId: string;
  investmentCost: number;
  loanAmount: number;
  annualInterestRate: number;
  loanTermYears: number;
  annualAvoidedLosses: number;
};

export type FinancialResults = {
  annualNetBenefit: number;
  annualDebtService: number;
  roi: number;
  paybackPeriod: number | null;
  dscrBefore: number | null;
  dscrAfter: number | null;
  projection: { year: number; cashFlow: number }[];
};

export type Scenario = {
  id: string;
  name: string;
  solutionName: string;
  investmentCost: number;
  annualAvoidedLosses: number;
  results: FinancialResults;
};

export type ValidationErrors = Partial<Record<keyof SimulationInputs, string>>;

/** Uses the existing mockFinancials formulas: net avoided loss, simple ROI/payback, amortized debt service and DSCR. */
export function calculateSimulation(
  inputs: SimulationInputs,
  sme: SME,
  solution: AdaptationSolution,
  annualOperatingCashFlow: number | null,
): FinancialResults {
  const annualNetBenefit = inputs.annualAvoidedLosses - solution.annualMaintenanceCost;
  const annualDebtService = inputs.loanAmount === 0
    ? 0
    : inputs.annualInterestRate === 0
      ? inputs.loanAmount / inputs.loanTermYears
      : inputs.loanAmount * inputs.annualInterestRate
        / (1 - Math.pow(1 + inputs.annualInterestRate, -inputs.loanTermYears));
  const dscrBefore = annualOperatingCashFlow === null
    ? null
    : annualOperatingCashFlow / sme.existingAnnualDebtService;
  const dscrAfter = annualOperatingCashFlow === null
    ? null
    : (annualOperatingCashFlow + annualNetBenefit)
      / (sme.existingAnnualDebtService + annualDebtService);
  const projection = [
    { year: 0, cashFlow: -inputs.investmentCost },
    ...Array.from({ length: inputs.loanTermYears }, (_, index) => ({
      year: index + 1,
      cashFlow: annualNetBenefit,
    })),
  ];

  return {
    annualNetBenefit,
    annualDebtService,
    roi: inputs.investmentCost > 0 ? annualNetBenefit / inputs.investmentCost * 100 : 0,
    paybackPeriod: annualNetBenefit > 0 ? inputs.investmentCost / annualNetBenefit : null,
    dscrBefore,
    dscrAfter,
    projection,
  };
}

export function validateSimulationInputs(inputs: SimulationInputs): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!Number.isFinite(inputs.investmentCost) || inputs.investmentCost <= 0) errors.investmentCost = "Enter an investment cost greater than zero.";
  if (!Number.isFinite(inputs.loanAmount) || inputs.loanAmount < 0) errors.loanAmount = "Loan amount cannot be negative.";
  else if (inputs.loanAmount > inputs.investmentCost) errors.loanAmount = "Loan amount cannot exceed investment cost.";
  if (!Number.isFinite(inputs.annualInterestRate) || inputs.annualInterestRate < 0 || inputs.annualInterestRate > 1) errors.annualInterestRate = "Enter an annual rate from 0% to 100%.";
  if (!Number.isInteger(inputs.loanTermYears) || inputs.loanTermYears < 1) errors.loanTermYears = "Loan term must be at least one whole year.";
  if (!Number.isFinite(inputs.annualAvoidedLosses) || inputs.annualAvoidedLosses < 0) errors.annualAvoidedLosses = "Avoided losses cannot be negative.";
  return errors;
}

export function buildScenarios(
  inputs: SimulationInputs,
  sme: SME,
  selectedSolution: AdaptationSolution,
  alternatives: AdaptationSolution[],
  annualOperatingCashFlow: number | null,
): Scenario[] {
  const setupScenario: Scenario = {
    id: "setup",
    name: "Current setup",
    solutionName: selectedSolution.name,
    investmentCost: inputs.investmentCost,
    annualAvoidedLosses: inputs.annualAvoidedLosses,
    results: calculateSimulation(inputs, sme, selectedSolution, annualOperatingCashFlow),
  };
  const financingShare = inputs.investmentCost > 0 ? inputs.loanAmount / inputs.investmentCost : 0;
  const scenarioAlternatives = alternatives.filter(solution => solution.id !== selectedSolution.id).map(solution => {
    const scenarioInputs: SimulationInputs = {
      ...inputs,
      solutionId: solution.id,
      investmentCost: solution.estimatedCost,
      loanAmount: Math.min(solution.estimatedCost, solution.estimatedCost * financingShare),
      annualAvoidedLosses: solution.expectedLossReduction,
    };
    return {
      id: solution.id,
      name: solution.name,
      solutionName: solution.name,
      investmentCost: solution.estimatedCost,
      annualAvoidedLosses: solution.expectedLossReduction,
      results: calculateSimulation(scenarioInputs, sme, solution, annualOperatingCashFlow),
    };
  });
  return [setupScenario, ...scenarioAlternatives];
}
