import { prepareSphere, type SphereData } from "./sphere";

// Share one worker across all visible planets. Only dispatch one job at a
// time so scrolling past a section can drop its pending work immediately.
type Job = { index: number; size: number; ready: (sphere: SphereData) => void };
const queue = new Map<number, Job>();
const cache = new Map<string, SphereData>();
let worker: Worker | undefined;
let busy = false;
let serial = 0;
let users = 0;
let fallback = false;
let fallbackFrame = 0;

export function retainRenderer() {
  users++;
  return () => {
    if (--users) return;
    worker?.terminate();
    cancelAnimationFrame(fallbackFrame);
    worker = undefined;
    busy = false;
    queue.clear();
    cache.clear();
  };
}

function finish(id: number, sphere: SphereData) {
  busy = false;
  const job = queue.get(id);
  queue.delete(id);
  if (job) {
    // At most eight small map previews and three full-size surfaces.
    const preview = job.size <= 128;
    const keys = [...cache].filter(([, data]) => (data.size <= 128) === preview);
    if (keys.length >= (preview ? 8 : 3)) cache.delete(keys[0][0]);
    cache.set(job.index + "/" + job.size, sphere);
    job.ready(sphere);
  }
  dispatch();
}

function dispatch() {
  if (busy || !queue.size) return;
  const [id, { index, size }] = queue.entries().next().value!;
  if (!worker && !fallback) {
    try {
      worker = new Worker(new URL("./sphere.worker.ts", import.meta.url), { type: "module" });
      worker.onmessage = ({ data }) => finish(data.id, data.sphere);
      worker.onerror = () => {
        worker?.terminate();
        worker = undefined;
        fallback = true;
        busy = false;
        dispatch();
      };
    } catch {
      fallback = true;
    }
  }
  busy = true;
  if (worker) worker.postMessage({ id, index, size });
  else fallbackFrame = requestAnimationFrame(() => {
    // Bound the synchronous work on browsers without dedicated workers.
    if (queue.has(id)) finish(id, prepareSphere(index, Math.min(size, 256)));
    else {
      busy = false;
      dispatch();
    }
  });
}

export function requestSphere(job: Job) {
  const data = cache.get(job.index + "/" + job.size);
  if (data) {
    job.ready(data);
    return () => {};
  }
  const id = ++serial;
  queue.set(id, job);
  dispatch();
  return () => { queue.delete(id); };
}
