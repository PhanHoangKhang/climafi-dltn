import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, BarChart3, Layers3, Repeat2, Shield, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { mockSolutions, type AdaptationSolution } from "../../data/mockSolutions";
import SolutionCard from "./components/SolutionCard";
import SolutionDetails from "./components/SolutionDetails";
import SolutionComparison from "./components/SolutionComparison";
import SolutionFilters from "./components/SolutionFilters";
import { filterAndSortSolutions, type SolutionFiltersState } from "./solutionFilters";
import { canCompareSolutions, getPrimarySolutionId, removeSolutionSelection, toggleSolutionSelection } from "./solutionSelection";

const defaultFilters:SolutionFiltersState={query:"",category:"All types",hazard:"All hazards",industry:"All industries",costRange:"Any range",sort:"effectiveness"};

export default function AdaptationSolutionsPage() {
  const [filters,setFilters]=useState(defaultFilters);
  const [selectedIds,setSelectedIds]=useState<string[]>([]);
  const [detailId,setDetailId]=useState<string|null>(null);
  const [comparisonOpen,setComparisonOpen]=useState(false);
  const comparisonRef=useRef<HTMLDivElement>(null);
  const categories=useMemo(()=>Array.from(new Set(mockSolutions.map(item=>item.category))),[]);
  const industries=useMemo(()=>Array.from(new Set(mockSolutions.flatMap(item=>item.suitableFor))),[]);
  const solutions=useMemo(()=>filterAndSortSolutions(mockSolutions,filters),[filters]);
  const selectedSolutions=useMemo(()=>selectedIds.map(id=>mockSolutions.find(solution=>solution.id===id)).filter((solution):solution is AdaptationSolution=>Boolean(solution)),[selectedIds]);
  const hasComparison=canCompareSolutions(selectedIds);
  const primarySolutionId=getPrimarySolutionId(selectedIds);
  const detailSolution=mockSolutions.find(solution=>solution.id===detailId)??null;
  const hazardList=Array.from(new Set(mockSolutions.flatMap(solution=>solution.hazards)));
  const minCost=Math.min(...mockSolutions.map(item=>item.estimatedCost));
  const maxCost=Math.max(...mockSolutions.map(item=>item.estimatedCost));
  const minReduction=Math.min(...mockSolutions.map(item=>item.expectedLossReduction));
  const maxReduction=Math.max(...mockSolutions.map(item=>item.expectedLossReduction));

  useEffect(()=>{if(comparisonOpen)comparisonRef.current?.scrollIntoView({behavior:"smooth",block:"start"});},[comparisonOpen]);

  function toggleSolution(id:string) {
    setSelectedIds(current=>toggleSolutionSelection(current,id));
  }
  function removeFromComparison(id:string) {
    const next=removeSolutionSelection(selectedIds,id);
    setSelectedIds(next);
    if(!canCompareSolutions(next))setComparisonOpen(false);
  }

  return <div className="min-h-screen bg-surface-secondary text-text-primary">
    <DashboardSidebar active="solutions"/>
    <main className="min-w-0 pt-14 md:ml-60 md:pt-0">
      <header className="sticky top-14 z-20 flex h-14 items-center justify-between border-b border-border bg-surface px-4 md:top-0 md:px-8"><div className="flex items-center gap-2 text-xs text-text-secondary"><Link to="/dashboard" className="text-inherit no-underline">Workspace</Link><span className="text-text-muted">/</span><span className="text-text-primary">Adaptation Solutions</span></div><span className="hidden text-xs text-text-secondary sm:inline">ClimaFi portfolio</span></header>
      <div className="mx-auto max-w-[1500px] space-y-5 p-4 pb-32 sm:p-6 sm:pb-32 lg:p-8 lg:pb-32">
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-1 text-[11px] font-medium tracking-[.12em] text-brand-hover">WORKSPACE</p><h1 className="text-2xl font-medium tracking-tight sm:text-3xl">Adaptation Solutions</h1><p className="mt-1.5 max-w-3xl text-sm text-text-secondary">Explore practical adaptation options to help reduce climate exposure and business disruption.</p></div>{hasComparison&&<button type="button" onClick={()=>setComparisonOpen(open=>!open)} className="inline-flex w-fit items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-text-inverse hover:bg-brand-hover"><Repeat2 size={17}/>{comparisonOpen?"Hide comparison":"Compare solutions"}<span className="rounded bg-white/20 px-1.5 py-0.5 text-xs">{selectedSolutions.length}</span></button>}</section>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><OverviewCard icon={<Layers3 size={18}/>} label="Available solutions" value={String(mockSolutions.length)} note="From project mock data"/><OverviewCard icon={<Wallet size={18}/>} label="Investment range" value={`₫${shortMoney(minCost)}–₫${shortMoney(maxCost)}`} note="Illustrative per solution"/><article className="rounded-md border border-border bg-surface p-4"><div className="flex items-center gap-2 text-brand-hover"><Shield size={18}/><span className="text-xs text-text-secondary">Target hazards</span></div><div className="mt-3 flex flex-wrap gap-1.5">{hazardList.length?hazardList.map(hazard=><span key={hazard} className="rounded bg-brand-light px-2 py-1 text-[11px] text-brand-hover">{hazard}</span>):<span className="text-sm font-medium">—</span>}</div></article><OverviewCard icon={<BarChart3 size={18}/>} label="Estimated annual loss reduction" value={`₫${shortMoney(minReduction)}–₫${shortMoney(maxReduction)}`} note="Illustrative estimate range"/></section>

        <SolutionFilters filters={filters} categories={categories} industries={industries} onChange={patch=>setFilters(current=>({...current,...patch}))}/>
        <div className="flex items-center justify-between gap-3"><p aria-live="polite" className="text-sm font-medium">{solutions.length} {solutions.length===1?"solution":"solutions"} found</p><span className="hidden text-[11px] text-text-muted sm:inline">Effectiveness and cost are fixture labels/estimates.</span></div>
        {solutions.length?<div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">{solutions.map(solution=><SolutionCard key={solution.id} solution={solution} selected={selectedIds.includes(solution.id)} onSelect={()=>toggleSolution(solution.id)} onDetails={()=>setDetailId(solution.id)}/>)}</div>:<section className="rounded-md border border-border bg-surface p-10 text-center"><p className="text-sm font-medium">No solutions match these filters.</p><button type="button" onClick={()=>setFilters(defaultFilters)} className="mt-3 text-xs font-medium text-brand-hover">Clear filters</button></section>}

        {comparisonOpen&&hasComparison&&<div ref={comparisonRef}><SolutionComparison solutions={selectedSolutions} onRemove={removeFromComparison}/></div>}
        <p className="text-[11px] leading-5 text-text-muted">All costs, maintenance amounts, avoided-loss estimates and effectiveness labels are illustrative values from the project mock solution data. Verify suitability and costs with a qualified local assessment.</p>
      </div>
      {selectedSolutions.length>0&&primarySolutionId&&<div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface/95 p-3 backdrop-blur-sm md:left-60 sm:p-4"><div className="mx-auto flex max-w-[1450px] flex-wrap items-center justify-between gap-3"><div className="flex min-w-0 items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand-light text-brand-hover"><Layers3 size={18}/></span><div className="min-w-0"><b className="block text-sm font-medium">{selectedSolutions.length} solution{selectedSolutions.length===1?"":"s"} selected</b><p className="max-w-[55vw] truncate text-xs text-text-secondary">{selectedSolutions.map(solution=>solution.name).join(", ")}</p></div></div><div className="ml-auto flex items-center gap-2"><button type="button" onClick={()=>{setSelectedIds([]);setComparisonOpen(false);}} className="hidden rounded-md px-3 py-2 text-xs text-text-secondary hover:bg-surface-secondary sm:block">Clear selection</button>{hasComparison&&<button type="button" onClick={()=>setComparisonOpen(true)} className="rounded-md border border-border px-3 py-2.5 text-xs font-medium hover:bg-surface-secondary">Compare</button>}<Link to={`/simulation?solutionId=${encodeURIComponent(primarySolutionId)}`} className="inline-flex items-center gap-2 rounded-md bg-brand px-3.5 py-2.5 text-xs font-medium text-text-inverse no-underline hover:bg-brand-hover sm:px-4 sm:text-sm">Continue to simulation <ArrowRight size={15}/></Link></div></div></div>}
      {detailSolution&&<SolutionDetails solution={detailSolution} selected={selectedIds.includes(detailSolution.id)} onClose={()=>setDetailId(null)} onSelect={()=>toggleSolution(detailSolution.id)}/>}
    </main>
  </div>;
}

function OverviewCard({icon,label,value,note}:{icon:React.ReactNode;label:string;value:string;note:string}) { return <article className="rounded-md border border-border bg-surface p-4"><div className="flex items-center gap-2 text-brand-hover">{icon}<span className="text-xs text-text-secondary">{label}</span></div><b className="mt-3 block text-lg font-medium tracking-tight">{value}</b><p className="mt-1 text-[11px] text-text-muted">{note}</p></article>; }
function shortMoney(value:number) { return new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:0}).format(value); }
