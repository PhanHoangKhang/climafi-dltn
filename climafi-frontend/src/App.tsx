import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import AssessmentPage from "./pages/AssessmentPage";
import AssessmentListPage from "./pages/AssessmentListPage";
import AssessmentWizard from "./features/assessment/AssessmentWizard";
import WorkspacePage from "./pages/WorkspacePage";
import SMEDetailPage from "./pages/SMEDetailPage";
import AdaptationSolutionsPage from "./features/adaptation-solutions/AdaptationSolutionsPage";
import FinancingReportsPage from "./features/financing-reports/FinancingReportsPage";
import FinancingReportDetailPage from "./features/financing-reports/FinancingReportDetailPage";
import { AssessmentProvider } from "./features/assessment/AssessmentContext";

const FinancialSimulationPage = lazy(() => import("./features/financial-simulation/FinancialSimulationPage"));

export default function App() {
  return (
    <BrowserRouter>
      <AssessmentProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/portfolio" element={<WorkspacePage section="portfolio" />} />
          <Route path="/portfolio/:id" element={<SMEDetailPage />} />
          <Route path="/solutions" element={<AdaptationSolutionsPage />} />
          <Route path="/simulation" element={<Suspense fallback={<div className="p-6 text-sm text-text-secondary">Loading simulation…</div>}><FinancialSimulationPage /></Suspense>} />
          <Route path="/financing-reports" element={<FinancingReportsPage />} />
          <Route path="/financing-reports/:id" element={<FinancingReportDetailPage />} />
          <Route path="/project-tracking" element={<WorkspacePage section="tracking" />} />
          <Route path="/monitoring-reports" element={<WorkspacePage section="monitoring" />} />
          <Route path="/assessment" element={<AssessmentListPage />} />
          <Route path="/assessment/new" element={<AssessmentWizard />} />
          <Route path="/assessment/:id" element={<AssessmentPage />} />
          <Route path="/assessments/new" element={<AssessmentWizard />} />
          <Route path="/assessments/:id" element={<AssessmentPage />} />
          <Route path="/assessments/:id" element={<AssessmentPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AssessmentProvider>
    </BrowserRouter>
  );
}
