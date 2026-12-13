import { Search } from "lucide-react";
import type { ClimateHazard } from "../../../data/mockSolutions";
import type { SolutionFiltersState, SolutionSort } from "../solutionFilters";
type Props = {
  filters: SolutionFiltersState;
  categories: string[];
  industries: string[];
  onChange: (patch: Partial<SolutionFiltersState>) => void;
};
const selectClass =
  "h-10 w-full rounded-md border border-border bg-surface px-3 text-xs text-text-primary outline-none focus:border-brand";

export default function SolutionFilters({
  filters,
  categories,
  industries,
  onChange,
}: Props) {
  return (
    <section className="grid gap-3 rounded-md border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-6">
      <label className="relative block lg:col-span-2">
        <span className="sr-only">Search solutions</span>
        <Search size={16} className="absolute left-3 top-3 text-text-muted" />
        <input
          value={filters.query}
          onChange={(event) => onChange({ query: event.target.value })}
          placeholder="Search name or keyword"
          className={`${selectClass} pl-9`}
        />
      </label>
      <label>
        <span className="mb-1 block text-[11px] text-text-secondary">
          Solution type
        </span>
        <select
          value={filters.category}
          onChange={(event) => onChange({ category: event.target.value })}
          className={selectClass}
        >
          <option>All types</option>
          {categories.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="mb-1 block text-[11px] text-text-secondary">
          Climate hazard
        </span>
        <select
          value={filters.hazard}
          onChange={(event) =>
            onChange({
              hazard: event.target.value as SolutionFiltersState["hazard"],
            })
          }
          className={selectClass}
        >
          <option>All hazards</option>
          {(["Flood", "Heat", "Drought", "Storm"] as ClimateHazard[]).map(
            (value) => (
              <option key={value}>{value}</option>
            ),
          )}
        </select>
      </label>
      <label>
        <span className="mb-1 block text-[11px] text-text-secondary">
          Industry
        </span>
        <select
          value={filters.industry}
          onChange={(event) => onChange({ industry: event.target.value })}
          className={selectClass}
        >
          <option>All industries</option>
          {industries.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="mb-1 block text-[11px] text-text-secondary">
          Investment
        </span>
        <select
          value={filters.costRange}
          onChange={(event) => onChange({ costRange: event.target.value })}
          className={selectClass}
        >
          <option>Any range</option>
          <option value="under-250">Under ₫250m</option>
          <option value="250-500">₫250m–₫500m</option>
          <option value="500-1000">₫500m–₫1b</option>
          <option value="over-1000">Over ₫1b</option>
        </select>
      </label>
      <label className="lg:col-span-6 lg:ml-auto lg:flex lg:items-center lg:gap-2">
        <span className="mb-1 block text-[11px] text-text-secondary lg:mb-0">
          Sort by
        </span>
        <select
          value={filters.sort}
          onChange={(event) =>
            onChange({ sort: event.target.value as SolutionSort })
          }
          className={`${selectClass} lg:w-56`}
        >
          <option value="effectiveness">Highest effectiveness</option>
          <option value="cost-asc">Lowest investment</option>
          <option value="cost-desc">Highest investment</option>
        </select>
      </label>
    </section>
  );
}
