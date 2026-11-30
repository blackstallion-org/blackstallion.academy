/**
 * Offline arena queue (founder's engineering directive, Part 03): when the arena's Wi-Fi or 4G drops, a recorded 10-second clip waits
 * in the iPad's IndexedDB with a PENDING_UPLOAD badge and is sent as soon as the connection returns. Nothing leaves the device until the
 * signed upload succeeds and the server confirms the file arrived; then the entry is deleted.
 */
export type QueuedClip = { attendanceId: string; token: string; cadet: string; recordedAt: string; bytes: number; blob: Blob };

const DB = "bsah-arena-clips";
const STORE = "clips";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new Error("This browser cannot queue clips (IndexedDB is unavailable)."));
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "attendanceId" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("Could not open the clip queue."));
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest | void): Promise<T | undefined> {
  const db = await open();
  return new Promise<T | undefined>((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const r = fn(t.objectStore(STORE));
    t.oncomplete = () => { db.close(); resolve(r ? (r.result as T) : undefined); };
    t.onerror = () => { db.close(); reject(t.error ?? new Error("The clip queue failed.")); };
    t.onabort = () => { db.close(); reject(t.error ?? new Error("The clip queue was refused (the device may be out of space).")); };
  });
}

export const queueClip = (clip: QueuedClip) => run<void>("readwrite", (s) => s.put(clip));
export const dropClip = (attendanceId: string) => run<void>("readwrite", (s) => s.delete(attendanceId));
export const pendingClips = async () => ((await run<QueuedClip[]>("readonly", (s) => s.getAll())) ?? []) as QueuedClip[];
