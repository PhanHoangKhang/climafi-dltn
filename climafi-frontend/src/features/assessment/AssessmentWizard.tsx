import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { mockRisk } from "../../data/mockRisk";
import { mockSMEs } from "../../data/mockSMEs";
import DashboardSidebar from "../../components/layout/DashboardSidebar";
import { useAssessments } from "./AssessmentContext";
import { calculateRisk, type Assessment } from "./assessmentData";
import { AssessmentReviewStep, BusinessAssetStep, HazardLocationStep, type AssessmentDraft } from "./components/AssessmentWizardSteps";

const steps = ["Business & Asset", "Hazard & Location", "Review"];

export default function AssessmentWizard() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { addAssessment } = useAssessments();
  const [draft, setDraft] = useState<AssessmentDraft>(() => {
    const sme = mockSMEs.find((item) => item.id === params.get("smeId")) ?? mockSMEs[0];
    return { smeId: sme.id, business: sme.businessName, industry: sme.industry, location: `${sme.location.district}, ${sme.location.city}`, description: "", asset: sme.assets[0]?.name ?? "", assetValue: String(sme.assets[0]?.value ?? ""), keyAssets: sme.assets.map((item) => item.name).join(", "), hazard: "Flood", exposure: null, vulnerability: null };
  });
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const computed = useMemo(() => draft.exposure !== null && draft.vulnerability !== null ? calculateRisk(draft.exposure, draft.vulnerability) : null, [draft.exposure, draft.vulnerability]);
  const update = (patch: Partial<AssessmentDraft>) => { setDraft((current) => ({ ...current, ...patch })); setError(""); };

  function next(event: FormEvent) {
    event.preventDefault();
    if (step === 0 && (!draft.business.trim() || !draft.industry.trim() || !draft.location.trim() || !draft.asset.trim() || !Number(draft.assetValue) || Number(draft.assetValue) <= 0)) {
      setError("Complete the required business and asset fields with a valid asset value."); return;
    }
    if (step === 1 && (draft.exposure === null || draft.vulnerability === null)) {
      setError("Set both exposure and vulnerability indices to continue."); return;
    }
    setError("");
    if (step < 2) { setStep((value) => value + 1); return; }
    const score = calculateRisk(draft.exposure!, draft.vulnerability!);
    const selectedSME = mockSMEs.find((item) => item.id === draft.smeId);
    const assessment: Assessment = {
      id: `ASM-${Date.now().toString().slice(-6)}`, smeId: draft.smeId || undefined,
      business: draft.business.trim(), industry: draft.industry.trim(), location: draft.location.trim(),
      asset: draft.asset.trim(), assetValue: Number(draft.assetValue), hazard: draft.hazard,
      exposure: draft.exposure, vulnerability: draft.vulnerability, ...score,
      date: new Date().toISOString().slice(0, 10), status: "Pending Review",
      businessDescription: draft.description.trim(), keyAssets: draft.keyAssets.trim(),
      ...(selectedSME?.id === "SME-001" && draft.hazard === "Flood" ? { climateProfile: mockRisk, factors: mockRisk.factors } : {}),
    };
    addAssessment(assessment);
    navigate(`/assessment/${assessment.id}`);
  }

  return <div className="min-h-screen bg-surface-secondary text-text-primary"><DashboardSidebar active="assessments"/><main className="min-w-0 px-4 pb-10 pt-20 md:ml-60 md:px-8 md:pt-8"><div className="mx-auto max-w-[1100px]">
    <Link to="/assessment" className="mb-5 inline-flex items-center gap-1.5 text-xs text-text-secondary no-underline hover:text-brand-hover"><ArrowLeft size={14}/>Climate assessments</Link>
    <div className="mb-6"><p className="mb-1.5 text-xs font-medium tracking-[.12em] text-brand-hover">CLIMATE ASSESSMENT</p><h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Create Assessment</h1><p className="mt-1.5 text-sm text-text-secondary">Add SME and asset information to initiate a climate risk assessment.</p></div>
    <div className="mb-6 grid grid-cols-3 gap-2" aria-label="Assessment steps">{steps.map((label,index)=><div key={label} className={`flex items-center gap-2 border-b-2 pb-3 text-xs sm:text-sm ${index <= step ? "border-brand text-text-primary" : "border-border text-text-muted"}`}><span className={`grid size-7 shrink-0 place-items-center rounded-full ${index < step ? "bg-brand text-white" : index === step ? "bg-brand-light text-brand-hover" : "bg-surface text-text-muted"}`}>{index < step ? <Check size={15}/> : index+1}</span><span className="font-medium">{label}</span></div>)}</div>
    <form onSubmit={next}>
      {step === 0 && <BusinessAssetStep draft={draft} update={update}/>}
      {step === 1 && <HazardLocationStep draft={draft} update={update} scoreError={Boolean(error)}/>}
      {step === 2 && <AssessmentReviewStep draft={draft} computed={computed}/>}
      {error && step !== 1 && <p role="alert" className="mt-3 text-sm text-risk-high">{error}</p>}
      <div className="mt-5 flex flex-col-reverse justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center"><span className="text-xs text-text-muted">Step {step+1} of {steps.length} · Assessment score is deterministic</span><div className="flex justify-end gap-2">{step > 0 && <button type="button" onClick={()=>{setStep(step-1);setError("")}} className="rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-medium hover:bg-surface-secondary">Back</button>}<button type="submit" className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-hover">{step === 2 ? "Save Assessment" : "Next: "+steps[step+1]}<ArrowRight size={15}/></button></div></div>
    </form>
  </div></main></div>;
}
