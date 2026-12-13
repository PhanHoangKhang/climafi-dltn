import { RotateCcw, Play } from "lucide-react";
import type { SME } from "../../../data/mockSMEs";
import type { AdaptationSolution } from "../../../data/mockSolutions";
import type { SimulationInputs, ValidationErrors } from "../financialSimulation";

type Props = {
  inputs: SimulationInputs;
  smes: SME[];
  solutions: AdaptationSolution[];
  errors: ValidationErrors;
  onChange: (patch: Partial<SimulationInputs>) => void;
  onRun: (event: React.FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
};

const inputClass = "mt-1.5 h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-text-primary outline-none focus:border-brand";

export default function SimulationForm({ inputs, smes, solutions, errors, onChange, onRun, onReset }: Props) {
  const selectedSolution = solutions.find(solution=>solution.id===inputs.solutionId);
  return <form onSubmit={onRun} noValidate className="rounded-md border border-border bg-surface p-4 sm:p-5">
    <div className="mb-5"><h2 className="text-base font-medium">Simulation setup</h2><p className="mt-1 text-xs text-text-secondary">Set the business, adaptation and financing assumptions.</p></div>
    <div className="space-y-4">
      <label className="block text-xs font-medium text-text-secondary">SME selection<select className={inputClass} value={inputs.smeId} onChange={event=>onChange({smeId:event.target.value})}>{smes.map(sme=><option key={sme.id} value={sme.id}>{sme.businessName}</option>)}</select></label>
      <label className="block text-xs font-medium text-text-secondary">Selected adaptation solution<select className={inputClass} value={inputs.solutionId} onChange={event=>onChange({solutionId:event.target.value})}>{solutions.map(solution=><option key={solution.id} value={solution.id}>{solution.name}</option>)}</select>{selectedSolution&&<small className="mt-1.5 block font-normal text-text-muted">Annual maintenance: {formatMoney(selectedSolution.annualMaintenanceCost)}</small>}</label>
      <NumberField label="Investment cost (VND)" value={inputs.investmentCost} error={errors.investmentCost} onChange={value=>onChange({investmentCost:value})}/>
      <NumberField label="Loan amount (VND)" value={inputs.loanAmount} error={errors.loanAmount} onChange={value=>onChange({loanAmount:value})}/>
      <p className="-mt-2 text-[11px] leading-5 text-text-muted">When opened from a selected solution, the initial loan amount follows the financing share in the mock financial fixture. Adjust it to match the planned financing.</p>
      <div className="grid grid-cols-2 gap-3"><NumberField label="Annual interest rate (%)" value={inputs.annualInterestRate*100} error={errors.annualInterestRate} onChange={value=>onChange({annualInterestRate:value/100})} step="0.1"/><NumberField label="Loan term (years)" value={inputs.loanTermYears} error={errors.loanTermYears} onChange={value=>onChange({loanTermYears:value})} step="1"/></div>
      <NumberField label="Est. annual avoided losses (VND)" value={inputs.annualAvoidedLosses} error={errors.annualAvoidedLosses} onChange={value=>onChange({annualAvoidedLosses:value})}/>
    </div>
    <div className="mt-5 rounded-md bg-surface-secondary p-3 text-[11px] leading-5 text-text-secondary">Illustrative assumptions. Avoided loss and maintenance values come from the selected solution; SME operating cash flow and current debt service come from the SME fixture.</div>
    <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row"><button type="button" onClick={onReset} className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-border px-3 py-2.5 text-xs font-medium text-text-secondary hover:bg-surface-secondary"><RotateCcw size={14}/> Reset</button><button type="submit" className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-text-primary px-3 py-2.5 text-xs font-medium text-text-inverse hover:bg-text-secondary"><Play size={14}/> Run Simulation</button></div>
  </form>;
}

function NumberField({label,value,error,onChange,step="1"}:{label:string;value:number;error?:string;onChange:(value:number)=>void;step?:string}) {
  return <label className="block text-xs font-medium text-text-secondary">{label}<input className={`${inputClass} ${error?"border-risk-high":""}`} type="number" step={step} value={Number.isNaN(value)?"":value} onChange={event=>onChange(event.target.value===""?Number.NaN:Number(event.target.value))}/>{error&&<small className="mt-1 block font-normal text-risk-high">{error}</small>}</label>;
}

function formatMoney(value:number) { return new Intl.NumberFormat("en-US",{style:"currency",currency:"VND",maximumFractionDigits:0}).format(value); }
