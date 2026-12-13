import { useEffect } from "react";
import { CalendarDays, Check, CloudRain, X } from "lucide-react";
import type { AdaptationSolution } from "../../../data/mockSolutions";

type Props={solution:AdaptationSolution;selected:boolean;onClose:()=>void;onSelect:()=>void};

export default function SolutionDetails({solution,selected,onClose,onSelect}:Props) {
  useEffect(()=>{const handleKey=(event:KeyboardEvent)=>{if(event.key==="Escape")onClose();};window.addEventListener("keydown",handleKey);return()=>window.removeEventListener("keydown",handleKey);},[onClose]);
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-0 sm:items-center sm:p-5" onMouseDown={event=>{if(event.target===event.currentTarget)onClose();}}>
    <section role="dialog" aria-modal="true" aria-labelledby="solution-detail-title" className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-xl border border-border bg-surface p-5 shadow-lg sm:rounded-lg sm:p-6">
      <div className="flex items-start justify-between gap-4"><div><p className="text-[11px] font-medium tracking-wide text-brand-hover">{solution.category} · ILLUSTRATIVE SOLUTION</p><h2 id="solution-detail-title" className="mt-1 text-xl font-medium">{solution.name}</h2></div><button type="button" aria-label="Close details" onClick={onClose} className="grid size-8 shrink-0 place-items-center rounded-md border border-border text-text-secondary hover:bg-surface-secondary"><X size={17}/></button></div>
      <p className="mt-4 text-sm leading-6 text-text-secondary">{solution.description}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <DetailGroup title="How it works"><p className="text-xs leading-5 text-text-secondary">{solution.description} Suitability and final design depend on a site-specific technical assessment.</p></DetailGroup>
        <DetailGroup title="Hazards addressed"><div className="flex flex-wrap gap-2">{solution.hazards.map(hazard=><span key={hazard} className="inline-flex items-center gap-1.5 rounded bg-brand-soft px-2.5 py-1.5 text-xs text-brand-hover"><CloudRain size={13}/>{hazard}</span>)}</div></DetailGroup>
        <DetailGroup title="Suitable assets"><ul className="space-y-1.5">{solution.suitableAssets.map(asset=><li key={asset} className="list-inside list-disc text-xs text-text-secondary">{asset}</li>)}</ul></DetailGroup>
        <DetailGroup title="Suitable industries"><div className="flex flex-wrap gap-2">{solution.suitableFor.map(industry=><span key={industry} className="rounded border border-border px-2.5 py-1.5 text-xs text-text-secondary">{industry}</span>)}</div></DetailGroup>
      </div>
      <div className="mt-5 rounded-md border border-border p-4"><h3 className="text-sm font-medium">Available cost and estimate fields</h3><div className="mt-3 grid gap-4 sm:grid-cols-3"><Fact label="Estimated investment" value={formatMoney(solution.estimatedCost)}/><Fact label="Annual maintenance" value={formatMoney(solution.annualMaintenanceCost)}/><Fact label="Expected annual loss reduction" value={formatMoney(solution.expectedLossReduction)}/></div><p className="mt-3 text-[11px] leading-5 text-text-muted">The mock data provides totals only; it does not include a line-item quote. Estimates are illustrative and unverified.</p></div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2"><DetailGroup title="Maintenance considerations"><ul className="space-y-1.5">{solution.maintenanceNotes.map(note=><li key={note} className="list-inside list-disc text-xs leading-5 text-text-secondary">{note}</li>)}</ul></DetailGroup><DetailGroup title="Illustrative implementation steps"><ol className="space-y-1.5">{solution.implementationSteps.map((step,index)=><li key={step} className="text-xs leading-5 text-text-secondary"><span className="mr-1.5 font-medium text-brand-hover">{index+1}.</span>{step}</li>)}</ol></DetailGroup></div>
      <div className="mt-4 rounded-md bg-surface-secondary p-4"><h3 className="text-xs font-medium">Data and assumptions</h3><ul className="mt-2 space-y-1.5">{solution.assumptions.map(item=><li key={item} className="list-inside list-disc text-[11px] leading-5 text-text-secondary">{item}</li>)}</ul><p className="mt-2 text-[11px] text-text-muted">Effectiveness: {solution.effectiveness} (illustrative mock classification) · Duration: {solution.implementationDuration}</p></div>
      <div className="mt-5 flex justify-end gap-2 border-t border-border pt-4"><button type="button" onClick={onClose} className="rounded-md border border-border px-4 py-2.5 text-xs font-medium hover:bg-surface-secondary">Close</button><button type="button" onClick={onSelect} className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-xs font-medium text-text-inverse hover:bg-brand-hover">{selected?<><Check size={14}/>Selected</>:"Select solution"}</button></div>
    </section>
  </div>;
}

function DetailGroup({title,children}:{title:string;children:React.ReactNode}) { return <div><h3 className="mb-2 flex items-center gap-1.5 text-xs font-medium"><CalendarDays size={14} className="text-brand-hover"/>{title}</h3>{children}</div>; }
function Fact({label,value}:{label:string;value:string}) { return <div><span className="block text-[11px] text-text-muted">{label}</span><b className="mt-1 block text-sm font-medium">{value}</b></div>; }
function formatMoney(value:number) { return new Intl.NumberFormat("en-US",{style:"currency",currency:"VND",maximumFractionDigits:0}).format(value); }
