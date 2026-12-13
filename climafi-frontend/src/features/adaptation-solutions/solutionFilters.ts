import type { AdaptationSolution, ClimateHazard } from "../../data/mockSolutions";

export type SolutionSort = "effectiveness" | "cost-asc" | "cost-desc";
export type SolutionFiltersState = { query: string; category: string; hazard: "All hazards" | ClimateHazard; industry: string; costRange: string; sort: SolutionSort };

export function filterAndSortSolutions(solutions: AdaptationSolution[], filters: SolutionFiltersState) {
  const query=filters.query.trim().toLowerCase();
  const filtered=solutions.filter(solution=>{
    const searchable=[solution.name,solution.category,solution.description,...solution.hazards,...solution.suitableFor,...solution.suitableAssets].join(" ").toLowerCase();
    const matchesQuery=!query||searchable.includes(query);
    const matchesCategory=filters.category==="All types"||solution.category===filters.category;
    const matchesHazard=filters.hazard==="All hazards"||solution.hazards.includes(filters.hazard);
    const matchesIndustry=filters.industry==="All industries"||solution.suitableFor.includes(filters.industry);
    const cost=solution.estimatedCost;
    const matchesCost=filters.costRange==="Any range"
      ||(filters.costRange==="under-250"&&cost<250_000_000)
      ||(filters.costRange==="250-500"&&cost>=250_000_000&&cost<=500_000_000)
      ||(filters.costRange==="500-1000"&&cost>500_000_000&&cost<=1_000_000_000)
      ||(filters.costRange==="over-1000"&&cost>1_000_000_000);
    return matchesQuery&&matchesCategory&&matchesHazard&&matchesIndustry&&matchesCost;
  });
  return filtered.sort((a,b)=>filters.sort==="cost-asc"
    ?a.estimatedCost-b.estimatedCost
    :filters.sort==="cost-desc"
      ?b.estimatedCost-a.estimatedCost
      :effectivenessOrder(b.effectiveness)-effectivenessOrder(a.effectiveness)||a.estimatedCost-b.estimatedCost);
}

function effectivenessOrder(level:string) { return level==="High"?2:level==="Medium"?1:0; }
