"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { finishClip, logAttendance, prepareClip } from "@/app/p/[token]/actions";
import { dropClip, pendingClips, queueClip, type QueuedClip } from "@/lib/passport/clip-queue";
import type { ActionSheet } from "@/lib/passport/server";

/**
 * The Instructor Arena Action Sheet (founder's engineering directive, Part 03), built for an iPad in the open:
 *  Tap 1 · the iPad camera reads the passport QR and opens this page (no scanner app needed).
 *  Tap 2 · "Log attendance": one tap records the verified session (time, hub, instructor) as the signed-in instructor.
 *  Tap 3 · "Record 10 s clip": the camera records at 1280×720 and stops itself at 10.0 seconds (about 2–4 MB of MP4), then uploads to
 *          the private session-clips bucket. Offline, the clip waits on the device with a PENDING_UPLOAD badge and syncs when the
 *          connection returns.
 */
const CLIP_MS = 10_000;
const BITRATE = 2_500_000;

function mp4Type(): string | null {
  if (typeof MediaRecorder === "undefined") return null;
  for (const t of ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"]) if (MediaRecorder.isTypeSupported(t)) return t;
  return null;
}

async function upload(clip: QueuedClip): Promise<boolean> {
  const prep = await prepareClip({ token: clip.token, attendanceId: clip.attendanceId, bytes: clip.bytes, type: "video/mp4" });
  if (!prep.ok) return false;
  const res = await fetch(prep.url, { method: "PUT", headers: { "content-type": "video/mp4", "x-upsert": "true" }, body: clip.blob }).catch(() => null);
  if (!res || !res.ok) return false;
  const done = await finishClip(clip.token, clip.attendanceId);
  if (!done.ok) return false;
  await dropClip(clip.attendanceId);
  return true;
}

export function ArenaActionSheet({ sheet }: { sheet: ActionSheet }) {
  const [attendance, setAttendance] = useState<{ id: string; at: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [recording, setRecording] = useState<number | null>(null);
  const [pending, setPending] = useState(0);
  const preview = useRef<HTMLVideoElement>(null);
  const mp4 = typeof window === "undefined" ? null : mp4Type();

  const sync = useCallback(async () => {
    let list: QueuedClip[] = [];
    try {
      list = await pendingClips();
    } catch {
      return;
    }
    for (const c of list) {
      if (!navigator.onLine) break;
      try {
        await upload(c);
      } catch {
        /* a flaky connection: this clip stays queued; try the next one */
      }
    }
    setPending((await pendingClips().catch(() => [])).length);
  }, []);

  useEffect(() => {
    // First sync after mount (deferred: the queue is read asynchronously from IndexedDB), then whenever the connection returns.
    const first = window.setTimeout(() => void sync(), 0);
    const on = () => void sync();
    window.addEventListener("online", on);
    window.addEventListener("focus", on);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener("online", on);
      window.removeEventListener("focus", on);
    };
  }, [sync]);

  async function onAttend() {
    setBusy(true);
    setMessage(null);
    const r = await logAttendance(sheet.tokenCode);
    setBusy(false);
    if (r.ok) setAttendance({ id: r.attendanceId, at: r.at });
    else setMessage(r.message);
  }

  async function onRecord() {
    if (!attendance || !mp4) return;
    setMessage(null);
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "environment" }, audio: false });
    } catch {
      setMessage("The camera could not be opened. Allow camera access for this site in Settings.");
      return;
    }
    if (preview.current) {
      preview.current.srcObject = stream;
      await preview.current.play().catch(() => undefined);
    }
    const chunks: Blob[] = [];
    const rec = new MediaRecorder(stream, { mimeType: mp4, videoBitsPerSecond: BITRATE });
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const started = performance.now();
    const tick = window.setInterval(() => setRecording(Math.min(10, (performance.now() - started) / 1000)), 100);
    rec.onstop = async () => {
      window.clearInterval(tick);
      stream.getTracks().forEach((t) => t.stop());
      if (preview.current) preview.current.srcObject = null;
      setRecording(null);
      const blob = new Blob(chunks, { type: "video/mp4" });
      const clip: QueuedClip = { attendanceId: attendance.id, token: sheet.tokenCode, cadet: sheet.name, recordedAt: new Date().toISOString(), bytes: blob.size, blob };
      let queued = true;
      try {
        await queueClip(clip);
      } catch {
        queued = false; // no IndexedDB (private browsing, or the device is full): only a direct upload can save it
      }
      setBusy(true);
      const sent = navigator.onLine ? await upload(clip).catch(() => false) : false;
      setBusy(false);
      setPending((await pendingClips().catch(() => [])).length);
      setMessage(
        sent
          ? "Clip uploaded to the cadet's record."
          : queued
            ? "Not sent yet: the clip is saved on this iPad and will upload when the connection returns."
            : "The clip could not be sent or saved on this iPad (storage unavailable). Please record it again when online.",
      );
    };
    rec.start(1000);
    setRecording(0);
    window.setTimeout(() => rec.state !== "inactive" && rec.stop(), CLIP_MS);
  }

  return (
    <section aria-labelledby="sheet-h" className="gutter mx-auto max-w-3xl py-[clamp(6.5rem,13vh,9rem)]">
      <p className="label text-brass">Instructor arena action sheet</p>
      <div className="mt-6 flex items-center gap-5">
        <span aria-hidden className="t-voice flex h-20 w-20 shrink-0 items-center justify-center border border-line bg-ember text-3xl text-gold">
          {sheet.name.slice(0, 1)}
        </span>
        <div>
          <h1 id="sheet-h" className="t-voice text-4xl text-bone">
            {sheet.name}
          </h1>
          <p className="label mt-2 text-sand">
            {sheet.rank} · {sheet.horse ?? "No stallion assigned"}
          </p>
          <p className="font-mono mt-1 text-xs text-dust">{sheet.tokenCode}</p>
        </div>
      </div>

      <ol className="mt-10 grid gap-4">
        <li className="plate p-5">
          <p className="label text-dust">Tap 2 · Attendance</p>
          {attendance ? (
            <p className="mt-3 text-bone" role="status">
              Session logged at {new Date(attendance.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}.
            </p>
          ) : (
            <button type="button" onClick={onAttend} disabled={busy} className="label mt-3 min-h-14 w-full border border-gold bg-gold px-6 text-night hover:bg-bone disabled:opacity-60">
              Log attendance
            </button>
          )}
        </li>
        <li className="plate p-5">
          <p className="label text-dust">Tap 3 · 10-second clip</p>
          {!mp4 ? (
            <p className="mt-3 text-sand">This browser cannot record MP4. Use the academy iPad (Safari).</p>
          ) : (
            <>
              <video ref={preview} muted playsInline aria-hidden className={recording === null ? "hidden" : "mt-3 aspect-video w-full bg-black object-cover"} />
              <button
                type="button"
                onClick={onRecord}
                disabled={!attendance || recording !== null || busy}
                className="label mt-3 min-h-14 w-full border border-line px-6 text-gold hover:border-gold disabled:opacity-50"
              >
                {recording !== null ? `Recording… ${recording.toFixed(1)} s / 10.0 s` : "Record 10 s clip"}
              </button>
              {!attendance && <p className="mt-2 text-sm text-dust">Log attendance first.</p>}
            </>
          )}
        </li>
      </ol>
      {pending > 0 && (
        <p className="font-mono mt-6 inline-block border border-gold px-3 py-1 text-xs text-gold" role="status">
          PENDING_UPLOAD · {pending} clip{pending > 1 ? "s" : ""} waiting for a connection
        </p>
      )}
      {message && (
        <p className="mt-6 text-sand" role="status">
          {message}
        </p>
      )}
    </section>
  );
}
