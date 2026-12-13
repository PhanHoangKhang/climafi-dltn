import { useMemo, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { mockAssessments } from "../../data/mockAssessments";
import { mockFinancials } from "../../data/mockFinancials";
import { mockSMEs, selectedSME } from "../../data/mockSMEs";
import { mockSolutions } from "../../data/mockSolutions";
import type { SimulationInputs, Scenario } from "./financialSimulation";
import { buildScenarios, validateSimulationInputs } from "./financialSimulation";
import SimulationForm from "./components/SimulationForm";
import FinancialResults from "./components/FinancialResults";
import ScenarioComparison from "./components/ScenarioComparison";

const assessment = mockAssessments.find(item=>item.smeId===mockFinancials.smeId);
const selectedSolution = mockSolutions.find(item=>item.id===assessment?.selectedSolutionId) ?? mockSolutions[0];
function getInitialInputs(solutionId?:string|null): SimulationInputs {
  const sme=mockSMEs.find(item=>item.id===mockFinancials.smeId)??selectedSME;
  const compatible=mockSolutions.filter(solution=>solution.suitableFor.includes(sme.industry));
  const solution=compatible.find(item=>item.id===solutionId)??compatible.find(item=>item.id===selectedSolution.id)??compatible[0]??selectedSolution;
  const isDefault=solution.id===selectedSolution.id;
  const financingShare=mockFinancials.investment.financingRequired/mockFinancials.investment.totalCost;
  return {
    smeId:sme.id,
    solutionId:solution.id,
    investmentCost:isDefault?mockFinancials.investment.totalCost:solution.estimatedCost,
    loanAmount:isDefault?mockFinancials.investment.financingRequired:Math.round(solution.estimatedCost*financingShare),
    annualInterestRate:mockFinancials.assumptions.loanInterestRate,
    loanTermYears:mockFinancials.assumptions.loanTermYears,
    annualAvoidedLosses:isDefault?mockFinancials.assumptions.annualAvoidedLoss:solution.expectedLossReduction,
  };
}

function getScenarios(inputs: SimulationInputs): Scenario[] {
  const sme = mockSMEs.find(item=>item.id===inputs.smeId) ?? selectedSME;
  const suitableSolutions = mockSolutions.filter(solution=>solution.suitableFor.includes(sme.industry));
  const solution = suitableSolutions.find(item=>item.id===inputs.solutionId) ?? suitableSolutions[0] ?? mockSolutions[0];
  const operatingCashFlow = inputs.smeId===mockFinancials.smeId ? mockFinancials.existingFinancials.annualOperatingCashFlow : null;
  return buildScenarios(inputs, sme, solution, suitableSolutions, operatingCashFlow);
}

export default function FinancialSimulationPage() {
  const [searchParams] = useSearchParams();
  const [initialInputs] = useState(()=>getInitialInputs(searchParams.get("solutionId")));
  const [inputs, setInputs] = useState<SimulationInputs>(initialInputs);
  const [scenarios, setScenarios] = useState<Scenario[]>(()=>getScenarios(initialInputs));
  const [selectedScenarioId, setSelectedScenarioId] = useState("setup");
  const [errors, setErrors] = useState<ReturnType<typeof validateSimulationInputs>>({});
  const [isDirty, setIsDirty] = useState(false);
  const sme = mockSMEs.find(item=>item.id===inputs.smeId) ?? selectedSME;
  const availableSolutions = useMemo(()=>mockSolutions.filter(solution=>solution.suitableFor.includes(sme.industry)),[sme.industry]);
  const selectedScenario = scenarios.find(scenario=>scenario.id===selectedScenarioId) ?? scenarios[0];

  function updateInputs(patch: Partial<SimulationInputs>) {
    if (patch.smeId) {
      const nextSme=mockSMEs.find(item=>item.id===patch.smeId) ?? selectedSME;
      const solutions=mockSolutions.filter(solution=>solution.suitableFor.includes(nextSme.industry));
      const solution=solutions.find(item=>item.id===inputs.solutionId) ?? solutions[0] ?? mockSolutions[0];
      setInputs(current=>({...current,smeId:nextSme.id,solutionId:solution.id,investmentCost:solution.estimatedCost,annualAvoidedLosses:solution.expectedLossReduction}));
    } else if (patch.solutionId) {
      const solution=availableSolutions.find(item=>item.id===patch.solutionId);
      setInputs(current=>({...current,...patch,...(solution?{investmentCost:solution.estimatedCost,annualAvoidedLosses:solution.expectedLossReduction}:{})}));
    } else {
      setInputs(current=>({...current,...patch}));
    }
    setErrors({});
    setIsDirty(true);
  }

  function runSimulation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors=validateSimulationInputs(inputs);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setScenarios(getScenarios(inputs));
    setSelectedScenarioId("setup");
    setIsDirty(false);
  }

  function resetSimulation() {
    setInputs(initialInputs);
    setScenarios(getScenarios(initialInputs));
    setSelectedScenarioId("setup");
    setErrors({});
    setIsDirty(false);
  }

  return <div className="min-h-screen bg-surface-secondary text-text-primary">
    <DashboardSidebar active="simulation"/>
    <main className="min-w-0 pt-14 md:ml-60 md:pt-0">
      <header className="sticky top-14 z-10 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:top-0 md:px-8"><div className="flex items-center gap-2 text-xs text-text-secondary"><Link to="/dashboard" className="text-inherit no-underline">Workspace</Link><span className="text-text-muted">/</span><span className="text-text-primary">Financial Simulation</span></div><span className="hidden text-xs text-text-secondary sm:inline">Illustrative model</span></header>
      <div className="mx-auto max-w-[1500px] space-y-5 p-4 sm:p-6 lg:p-8">
        <div><p className="mb-1 text-[11px] font-medium tracking-[.12em] text-brand-hover">FINANCIAL ANALYSIS</p><h1 className="text-2xl font-medium tracking-tight sm:text-3xl">Financial Simulation</h1><p className="mt-1.5 text-sm text-text-secondary">Estimate the financial outcomes of climate adaptation investment using the project’s sample assumptions.</p></div>
        <div className="grid items-start gap-4 xl:grid-cols-[minmax(310px,360px)_minmax(0,1fr)]">
          <SimulationForm inputs={inputs} smes={mockSMEs} solutions={availableSolutions} errors={errors} onChange={updateInputs} onRun={runSimulation} onReset={resetSimulation}/>
          <section className="min-w-0 space-y-3"><div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs text-text-secondary">Financial model · VND</span>{isDirty&&<span className="rounded bg-brand-light px-2.5 py-1.5 text-[11px] text-brand-hover">Setup changed · run simulation to refresh</span>}</div><FinancialResults results={selectedScenario.results} annualAvoidedLosses={selectedScenario.annualAvoidedLosses} scenarioName={selectedScenario.name}/></section>
        </div>
        <ScenarioComparison scenarios={scenarios} selectedId={selectedScenarioId} onSelect={scenario=>setSelectedScenarioId(scenario.id)}/>
      </div>
    </main>
  </div>;
}
