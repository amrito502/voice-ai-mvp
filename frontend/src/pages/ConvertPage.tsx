import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, Download, Play, Wand2 } from "lucide-react";
import { convertAudio, fetchVoices, VoicePreset } from "../lib/api";
import { Dropzone } from "../components/Dropzone";

function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}

export function ConvertPage({ onToast }: { onToast: (m: string) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [pitch, setPitch] = useState<number>(0);
  const [busy, setBusy] = useState(false);
  const [outUrl, setOutUrl] = useState("");
  const [voices, setVoices] = useState<VoicePreset[]>([]);
  const [voiceId, setVoiceId] = useState<string>("neutral");

  useEffect(() => {
    fetchVoices()
      .then((v) => setVoices(v))
      .catch(() => setVoices([]));
  }, []);

  useEffect(() => {
    const v = voices.find((x) => x.id === voiceId);
    if (v) setPitch(v.pitch);
  }, [voiceId, voices]);

  const pitchLabel = useMemo(() => `${pitch >= 0 ? "+" : ""}${pitch.toFixed(1)} semitones`, [pitch]);

  async function run() {
    setOutUrl("");
    if (!file) {
      onToast("Please upload an audio file first.");
      return;
    }
    setBusy(true);
    try {
      const res = await convertAudio(file, pitch);
      setOutUrl(res.url);
      onToast("Conversion complete.");
    } catch (e: any) {
      onToast(e?.message || "Convert failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-max py-10">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-blue-300/90">Studio</div>
                <h1 className="mt-2 text-2xl font-extrabold tracking-tight">
                  Convert voice from audio — fast MVP
                </h1>
                <p className="muted mt-2 text-sm">
                  Upload a clip, pick a preset (or tune pitch), and export a WAV.
                </p>
              </div>
              <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800/80">
                <Wand2 className="h-5 w-5 text-blue-300" />
              </div>
            </div>

            <div className="mt-6">
              <Dropzone value={file} onChange={setFile} />
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <div className="label mb-2">Preset</div>
                <select
                  className="input"
                  value={voiceId}
                  onChange={(e) => setVoiceId(e.target.value)}
                >
                  {voices.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <div className="label mb-2">Pitch</div>
                <div className="flex items-center gap-3">
                  <input
                    className="w-full accent-blue-500"
                    type="range"
                    min={-12}
                    max={12}
                    step={0.5}
                    value={pitch}
                    onChange={(e) => setPitch(clamp(parseFloat(e.target.value), -12, 12))}
                  />
                  <div className="w-32 text-right text-sm font-bold">{pitchLabel}</div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="btn btn-primary" disabled={busy} onClick={run}>
                {busy ? "Processing..." : "Convert"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                className="btn btn-ghost"
                onClick={() => setPitch((p) => clamp(p - 2, -12, 12))}
              >
                -2
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => setPitch((p) => clamp(p + 2, -12, 12))}
              >
                +2
              </button>

              {outUrl ? (
                <a className="btn btn-ghost" href={outUrl} target="_blank" rel="noreferrer">
                  <Download className="h-4 w-4" />
                  Download WAV
                </a>
              ) : null}
            </div>

            {outUrl ? (
              <div className="mt-5 rounded-2xl border border-slate-800/70 bg-slate-950/30 p-4">
                <div className="muted text-xs font-semibold">Preview</div>
                <audio className="mt-2 w-full" controls src={outUrl} />
              </div>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card p-5">
              <div className="text-sm font-bold">Export-ready</div>
              <div className="muted mt-2 text-sm">Outputs WAV and stores in Laravel public storage.</div>
            </div>
            <div className="card p-5">
              <div className="text-sm font-bold">Queue-friendly</div>
              <div className="muted mt-2 text-sm">Designed to upgrade to background jobs (Horizon) later.</div>
            </div>
            <div className="card p-5">
              <div className="text-sm font-bold">API-first</div>
              <div className="muted mt-2 text-sm">Frontend uses clean REST endpoints; easy to add auth/credits.</div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="card p-6">
            <div className="text-sm font-extrabold">Tips</div>
            <ul className="muted mt-3 list-disc space-y-2 pl-5 text-sm">
              <li>Use clear speech and low background noise.</li>
              <li>Pitch shift is an MVP effect; AI conversion can be added later.</li>
              <li>Keep clips under 20MB for fast processing.</li>
            </ul>
          </div>

          <div className="card p-6">
            <div className="text-sm font-extrabold">Roadmap</div>
            <div className="muted mt-3 text-sm space-y-2">
              <div>• Voice library with categories & search</div>
              <div>• History + sharing links</div>
              <div>• Stripe credits + limits</div>
              <div>• Real AI (RVC/XTTS) on GPU</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
