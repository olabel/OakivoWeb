import {
  evaluateComplianceMatrix,
  evaluateRiskPosture,
  type ComplianceAnswers,
  type RiskQuestionMeta
} from './sharedEngine';

export type DiagnosticWorkerRequest =
  | {
      id: string;
      type: 'COMPLIANCE_EVAL';
      payload: ComplianceAnswers;
    }
  | {
      id: string;
      type: 'RISK_EVAL';
      payload: {
        answers: Record<number, number>;
        domains: RiskQuestionMeta[];
      };
    };

self.onmessage = (event: MessageEvent<DiagnosticWorkerRequest>) => {
  const { id, type, payload } = event.data;

  try {
    if (type === 'COMPLIANCE_EVAL') {
      const result = evaluateComplianceMatrix(payload, true);
      self.postMessage({ id, ok: true, result });
      return;
    }

    if (type === 'RISK_EVAL') {
      const result = evaluateRiskPosture(payload.answers, payload.domains, true);
      self.postMessage({ id, ok: true, result });
      return;
    }

    self.postMessage({ id, ok: false, error: 'Unsupported worker operation.' });
  } catch (err) {
    self.postMessage({
      id,
      ok: false,
      error: err instanceof Error ? err.message : 'Worker evaluation error'
    });
  }
};
