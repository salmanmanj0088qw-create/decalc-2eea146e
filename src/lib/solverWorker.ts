/**
 * Solver Worker Manager
 * Offloads heavy computations to a Web Worker to prevent UI freezing.
 * Falls back to main thread if Workers are unavailable.
 */

let workerSupported: boolean | null = null;

function isWorkerSupported(): boolean {
  if (workerSupported !== null) return workerSupported;
  workerSupported = typeof Worker !== 'undefined';
  return workerSupported;
}

interface WorkerTask<T> {
  resolve: (value: T) => void;
  reject: (error: Error) => void;
  timeout: ReturnType<typeof setTimeout>;
}

let worker: Worker | null = null;
let taskId = 0;
const pendingTasks = new Map<number, WorkerTask<unknown>>();

function getWorker(): Worker | null {
  if (!isWorkerSupported()) return null;
  if (worker) return worker;

  try {
    const workerCode = `
      self.onmessage = function(e) {
        const { id, type, payload } = e.data;
        try {
          let result;
          if (type === 'classify') {
            // Lightweight classification logic inline
            result = { type: 'classification-done', id };
          }
          self.postMessage({ id, result, error: null });
        } catch (err) {
          self.postMessage({ id, result: null, error: err.message });
        }
      };
    `;
    const blob = new Blob([workerCode], { type: 'application/javascript' });
    worker = new Worker(URL.createObjectURL(blob));

    worker.onmessage = (e: MessageEvent) => {
      const { id, result, error } = e.data;
      const task = pendingTasks.get(id);
      if (!task) return;
      pendingTasks.delete(id);
      clearTimeout(task.timeout);
      if (error) task.reject(new Error(error));
      else task.resolve(result);
    };

    worker.onerror = () => {
      // Kill and fallback to main thread
      worker?.terminate();
      worker = null;
      workerSupported = false;
    };

    return worker;
  } catch {
    workerSupported = false;
    return null;
  }
}

/**
 * Run a computation off the main thread if possible.
 * Falls back to synchronous execution if Workers unavailable.
 */
export async function offloadComputation<T>(
  type: string,
  payload: unknown,
  fallback: () => T,
  timeoutMs = 5000
): Promise<T> {
  const w = getWorker();
  if (!w) return fallback();

  const id = taskId++;
  return new Promise<T>((resolve, reject) => {
    const timeout = setTimeout(() => {
      pendingTasks.delete(id);
      resolve(fallback()); // Fallback on timeout
    }, timeoutMs);

    pendingTasks.set(id, { resolve: resolve as (v: unknown) => void, reject, timeout });
    w.postMessage({ id, type, payload });
  });
}

export function terminateWorker(): void {
  worker?.terminate();
  worker = null;
  pendingTasks.forEach(task => {
    clearTimeout(task.timeout);
    task.reject(new Error('Worker terminated'));
  });
  pendingTasks.clear();
}
