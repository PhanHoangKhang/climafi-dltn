import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { initialAssessments, type Assessment } from "./assessmentData";
type ContextValue = {
  assessments: Assessment[];
  addAssessment: (assessment: Assessment) => void;
};
const Context = createContext<ContextValue | null>(null);
export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [assessments, setAssessments] = useState(initialAssessments);
  const value = useMemo(
    () => ({
      assessments,
      addAssessment: (a: Assessment) =>
        setAssessments((current) => [a, ...current]),
    }),
    [assessments],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useAssessments() {
  const value = useContext(Context);
  if (!value) throw new Error("AssessmentProvider is missing");
  return value;
}
