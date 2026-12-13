import { useMemo, useState } from "react";
import { ClipboardList, Clock3, Plus, Search, TriangleAlert, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { useAssessments } from "../features/assessment/AssessmentContext";
import AssessmentTable, { assessmentRows } from "../features/assessment/components/AssessmentTable";

const field = "h-10 rounded-md border border-border bg-surface px-3 text-sm text-text-primary outline-none focus:border-brand";

export default function AssessmentListPage() {
  const { assessments } = useAssessments();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [industry, setIndustry] = useState("All industries");
  const [location, setLocation] = useState("All locations");
  const [hazard, setHazard] = useState("All hazards");
  const rows = useMemo(() => assessmentRows(assessments).filter((row) => {
    const search = `${row.name} ${row.assessment?.id ?? ""}`.toLowerCase();
    const rowStatus = row.assessment?.status ?? "Incomplete profile";
    return search.includes(query.toLowerCase()) && (status === "All statuses" || status === rowStatus) && (industry === "All industries" || industry === row.industry) && (location === "All locations" || location === row.location) && (hazard === "All hazards" || hazard === row.assessment?.hazard);
  }), [assessments, query, status, industry, location, hazard]);
  const completed = assessments.filter((item) => item.status === "Completed").length;
  const pending = assessments.filter((item) => !item.status || item.status === "Pending Review").length;
  const incomplete = Math.max(0, rowsForSMECount() - new Set(assessments.map((item) => item.smeId).filter(Boolean)).size);
  const industries = [...new Set(assessmentRows(assessments).map((row) => row.industry))];
  const locations = [...new Set(assessmentRows(assessments).map((row) => row.location))];
  const hazards = [...new Set(assessments.map((item) => item.hazard))];

  return <div className="min-h-screen bg-surface-secondary text-text-primary"><DashboardSidebar active="assessments" /><main className="min-w-0 px-4 pb-8 pt-20 md:ml-60 md:px-8 md:pt-8"><div className="mx-auto max-w-[1500px]">
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-1.5 text-xs font-medium tracking-[.12em] text-brand-hover">WORKSPACE</p><h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Climate Assessments</h1><p className="mt-1.5 text-sm text-text-secondary">Manage and review climate risk assessments across your SME portfolio.</p></div><Link to="/assessment/new" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md bg-brand px-4 text-sm font-medium text-white no-underline hover:bg-brand-hover"><Plus size={17}/>Create Assessment</Link></div>
    <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><Metric icon={<ClipboardList size={20}/>} label="Total assessments" value={assessments.length}/><Metric icon={<CheckCircle2 size={20}/>} label="Completed" value={completed} tone="green"/><Metric icon={<Clock3 size={20}/>} label="Pending review" value={pending}/><Metric icon={<TriangleAlert size={20}/>} label="Incomplete profiles" value={incomplete}/></div>
    <div className="mb-4 grid gap-3 lg:grid-cols-[1.4fr_repeat(4,minmax(130px,1fr))]"><label className="relative"><Search size={17} className="absolute left-3 top-3 text-text-muted"/><input className={`${field} w-full pl-9`} placeholder="Search by SME name or assessment ID..." value={query} onChange={(e)=>setQuery(e.target.value)}/></label><Select value={status} onChange={setStatus} values={["All statuses","Pending Review","Completed","Incomplete profile"]} label="Status"/><Select value={industry} onChange={setIndustry} values={["All industries",...industries]} label="Industry"/><Select value={location} onChange={setLocation} values={["All locations",...locations]} label="Location"/><Select value={hazard} onChange={setHazard} values={["All hazards",...hazards]} label="Hazard"/></div>
    <div className="mb-2 text-sm text-text-secondary">{rows.length} portfolio {rows.length === 1 ? "record" : "records"}</div><AssessmentTable rows={rows}/>
    <p className="mt-3 text-xs leading-5 text-text-muted">Incomplete profiles are SMEs without a saved assessment. No risk score or climate hazard is inferred for them.</p>
  </div></main></div>;
}

function rowsForSMECount() { return assessmentRows([]).length; }
function Metric({ icon, label, value, tone = "orange" }: { icon: React.ReactNode; label: string; value: number; tone?: "orange" | "green" }) { return <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-4"><div className={`grid size-10 shrink-0 place-items-center rounded-md ${tone === "green" ? "bg-[var(--color-risk-low-bg)] text-risk-low" : "bg-brand-light text-brand-hover"}`}>{icon}</div><div><p className="text-xs text-text-secondary">{label}</p><b className="mt-0.5 block text-2xl font-semibold leading-none">{value}</b></div></div>; }
function Select({ label, values, value, onChange }: { label: string; values: string[]; value: string; onChange: (value:string)=>void }) { return <label className="grid gap-1 text-[11px] text-text-secondary">{label}<select className={field} value={value} onChange={(e)=>onChange(e.target.value)}>{values.map((v)=><option key={v}>{v}</option>)}</select></label>; }
