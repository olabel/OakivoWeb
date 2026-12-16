import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface GraderPrefillSnapshot {
  securityScore?: number;
  securityGrade?: 'A' | 'B' | 'C';
  complianceGaps?: string[];
  weeklyHoursSaved?: number;
  annualSavingsCad?: number;
  paybackWeeks?: number;
  sectorId?: string;
  selectedTools?: string[];
  capturedAt?: string;
}

interface DiagnosticContextType {
  snapshot: GraderPrefillSnapshot | null;
  setSnapshot: (data: GraderPrefillSnapshot | null) => void;
}

const DiagnosticContext = createContext<DiagnosticContextType | undefined>(undefined);

export const DiagnosticProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [snapshot, setSnapshot] = useState<GraderPrefillSnapshot | null>(null);

  return (
    <DiagnosticContext.Provider value={{ snapshot, setSnapshot }}>
      {children}
    </DiagnosticContext.Provider>
  );
};

export const useDiagnostic = (): DiagnosticContextType => {
  const ctx = useContext(DiagnosticContext);
  if (!ctx) {
    throw new Error('useDiagnostic must be used within a DiagnosticProvider');
  }
  return ctx;
};
