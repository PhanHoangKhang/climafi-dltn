import { X } from "lucide-react";
import type { AdaptationSolution } from "../../../data/mockSolutions";

export default function SolutionComparison({solutions,onRemove}:{solutions:AdaptationSolution[];onRemove:(id:string)=>void}) {
  return <section id="solution-comparison" className="scroll-mt-20 overflow-hidden rounded-md border border-border bg-surface"><div className="flex flex-wrap items-start justify-between gap-3 border-b border-border p-4 sm:p-5"><div><p className="text-[11px] font-medium tracking-wide text-brand-hover">SIDE-BY-SIDE REVIEW</p><h2 className="mt-1 text-base font-medium">Compare selected solutions</h2><p className="mt-1 text-xs text-text-secondary">Illustrative mock estimates; suitability should be confirmed for each site.</p></div><span className="rounded bg-brand-light px-2.5 py-1.5 text-xs text-brand-hover">{solutions.length} selected</span></div><div className="overflow-x-auto"><table className="w-full min-w-[700px] border-collapse text-left text-xs"><thead className="bg-surface-secondary"><tr><th className="px-4 py-3 font-medium text-text-secondary">MEASURE</th>{solutions.map(solution=><th key={solution.id} className="min-w-44 px-4 py-3 align-top"><div className="flex items-start justify-between gap-2"><span className="font-medium leading-5 text-text-primary">{solution.name}</span><button type="button" aria-label={`Remove ${solution.name} from comparison`} onClick={()=>onRemove(solution.id)} className="grid size-6 shrink-0 place-items-center rounded text-text-muted hover:bg-surface hover:text-text-primary"><X size={14}/></button></div></th>)}</tr></thead><tbody>{[
    {label:"Investment cost",value:(solution:AdaptationSolution)=>formatMoney(solution.estimatedCost)},
    {label:"Annual maintenance",value:(solution:AdaptationSolution)=>formatMoney(solution.annualMaintenanceCost)},
    {label:"Expected annual loss reduction",value:(solution:AdaptationSolution)=>formatMoney(solution.expectedLossReduction)},
    {label:"Effectiveness (mock label)",value:(solution:AdaptationSolution)=>solution.effectiveness},
    {label:"Implementation duration",value:(solution:AdaptationSolution)=>solution.implementationDuration},
  ].map(row=><tr key={row.label} className="border-t border-border"><th className="px-4 py-3 font-medium text-text-secondary">{row.label}</th>{solutions.map(solution=><td key={solution.id} className="px-4 py-3 text-text-primary">{row.value(solution)}</td>)}</tr>)}</tbody></table></div></section>;
}

function formatMoney(value:number) { return new Intl.NumberFormat("en-US",{style:"currency",currency:"VND",maximumFractionDigits:0}).format(value); }
