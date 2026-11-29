import {
  evaluateComplianceMatrix,
  evaluateRiskPosture,
  type ComplianceAnswers,
  type ComplianceEvaluationResult,
  type RiskEvaluationResult,
  type RiskQuestionMeta
} from '../src/workers/sharedEngine';

interface PendingTask<T> {
  resolve: (value: T) => void;
  reject: (err: Error) => void;
  timeoutId: ReturnType<typeof setTimeout>;
}

let workerInstance: Worker | null = null;
let workerFailed = false;
const pendingTasks = new Map<string, PendingTask<any>>();

function getWorker(): Worker | null {
  if (workerFailed || typeof window === 'undefined' || typeof Worker === 'undefined') {
    return null;
  }

  if (!workerInstance) {
    try {
      workerInstance = new Worker(
        new URL('../src/workers/diagnostic.worker.ts', import.meta.url),
        { type: 'module' }
      );

      workerInstance.onmessage = (event: MessageEvent<{ id: string; ok: boolean; result?: any; error?: string }>) => {
        const { id, ok, result, error } = event.data || {};
        const pending = pendingTasks.get(id);
        if (!pending) return;
        clearTimeout(pending.timeoutId);
        pendingTasks.delete(id);

        if (ok) {
          pending.resolve(result);
        } else {
          pending.reject(new Error(error || 'Diagnostic worker failed'));
        }
      };

      workerInstance.onerror = (err) => {
        workerFailed = true;
        workerInstance = null;
        for (const [id, pending] of pendingTasks.entries()) {
          clearTimeout(pending.timeoutId);
          pending.reject(new Error(err.message || 'Worker crashed'));
          pendingTasks.delete(id);
        }
      };
    } catch {
      workerFailed = true;
      return null;
    }
  }

  return workerInstance;
}

function dispatchToWorker<T>(
  type: 'COMPLIANCE_EVAL' | 'RISK_EVAL',
  payload: unknown,
  fallbackFn: () => T,
  signal?: AbortSignal
): Promise<T> {
  if (signal?.aborted) {
    return Promise.reject(new DOMException('Diagnostic computation aborted', 'AbortError'));
  }

  const worker = getWorker();
  if (!worker) {
    return Promise.resolve(fallbackFn());
  }

  const id = `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return new Promise<T>((resolve, reject) => {
    const cleanupAbort = () => {
      const pending = pendingTasks.get(id);
      if (pending) {
        clearTimeout(pending.timeoutId);
        pendingTasks.delete(id);
      }
      reject(new DOMException('Diagnostic computation aborted', 'AbortError'));
    };

    if (signal) {
      signal.addEventListener('abort', cleanupAbort, { once: true });
    }

    const timeoutId = setTimeout(() => {
      pendingTasks.delete(id);
      if (signal) signal.removeEventListener('abort', cleanupAbort);
      // Fall back gracefully if a sandbox blocks module workers
      resolve(fallbackFn());
    }, 3500);

    pendingTasks.set(id, {
      resolve: (val) => {
        if (signal) signal.removeEventListener('abort', cleanupAbort);
        resolve(val);
      },
      reject: () => {
        if (signal) signal.removeEventListener('abort', cleanupAbort);
        resolve(fallbackFn());
      },
      timeoutId
    });

    worker.postMessage({ id, type, payload });
  });
}

export function evaluateComplianceAsync(
  answers: ComplianceAnswers,
  signal?: AbortSignal
): Promise<ComplianceEvaluationResult> {
  return dispatchToWorker(
    'COMPLIANCE_EVAL',
    answers,
    () => evaluateComplianceMatrix(answers, false),
    signal
  );
}

export function evaluateRiskAsync(
  answers: Record<number, number>,
  domains: RiskQuestionMeta[],
  signal?: AbortSignal
): Promise<RiskEvaluationResult> {
  return dispatchToWorker(
    'RISK_EVAL',
    { answers, domains },
    () => evaluateRiskPosture(answers, domains, false),
    signal
  );
}
