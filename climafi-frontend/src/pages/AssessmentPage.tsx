import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import DashboardSidebar from "../components/layout/DashboardSidebar";
import { useAssessments } from "../features/assessment/AssessmentContext";
import AssessmentHistory from "../features/assessment/components/AssessmentHistory";
import AssessmentResult from "../features/assessment/components/AssessmentResult";

export default function AssessmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { assessments } = useAssessments();
  const item = assessments.find((assessment) => assessment.id === id);

  return <div className="min-h-screen bg-surface-secondary text-text-primary"><DashboardSidebar active="assessments"/><main className="min-w-0 px-4 pb-8 pt-20 md:ml-60 md:px-8 md:pt-8"><div className="mx-auto max-w-[1200px]">
    <Link to="/assessment" className="mb-5 inline-flex items-center gap-1.5 text-xs text-text-secondary no-underline hover:text-brand-hover"><ArrowLeft size={14}/>Climate assessments</Link>
    {!item ? <section className="rounded-lg border border-border bg-surface p-6"><h1 className="text-lg font-medium">Assessment not found</h1><p className="mt-1 text-sm text-text-secondary">This assessment may not exist in the current mock session.</p><Link to="/assessment" className="mt-4 inline-flex text-sm text-brand-hover">Return to assessments</Link></section> : <><div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="mb-1.5 text-xs font-medium tracking-[.12em] text-brand-hover">ASSESSMENT DETAILS · {item.id}</p><h1 className="text-2xl font-semibold tracking-tight">{item.business}</h1><p className="mt-1.5 text-sm text-text-secondary">{item.location} · {item.industry}</p></div><Link to="/assessment/new" className="inline-flex w-fit rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white no-underline hover:bg-brand-hover">Create assessment</Link></div><AssessmentResult item={item} onDashboard={()=>navigate("/dashboard")} onNew={()=>navigate("/assessment/new")}/><AssessmentHistory assessments={assessments}/></>}
  </div></main></div>;
}
