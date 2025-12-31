import React, { useState } from "react";
import { Download, Sparkles } from "lucide-react";
import { tts } from "../lib/api";

export function TtsPage({ onToast }: { onToast: (m: string) => void }) {
  const [text, setText] = useState("Hello! This is a demo text to speech.");
  const [busy, setBusy] = useState(false);
  const [outUrl, setOutUrl] = useState("");

  async function run() {
    setOutUrl("");
    if (!text.trim()) {
      onToast("Write some text first.");
      return;
    }
    setBusy(true);
    try {
      const res = await tts(text);
      setOutUrl(res.url);
      onToast("TTS generated.");
    } catch (e: any) {
      onToast(e?.message || "TTS failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-max py-10">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-blue-300/90">Text-to-Speech</div>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight">Generate voice from text</h1>
              <p className="muted mt-2 text-sm">Offline TTS via espeak (simple, fast, no API keys).</p>
            </div>
            <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-800/80">
              <Sparkles className="h-5 w-5 text-blue-300" />
            </div>
          </div>

          <div className="mt-6">
            <div className="label mb-2">Text</div>
            <textarea
              className="input min-h-[140px]"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button className="btn btn-primary" disabled={busy} onClick={run}>
              {busy ? "Generating..." : "Generate"}
            </button>
            {outUrl ? (
              <a className="btn btn-ghost" href={outUrl} target="_blank" rel="noreferrer">
                <Download className="h-4 w-4" /> Download WAV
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

        <aside className="space-y-6">
          <div className="card p-6">
            <div className="text-sm font-extrabold">Production upgrade</div>
            <div className="muted mt-3 text-sm space-y-2">
              <div>• Add real neural TTS with voice selection</div>
              <div>• Rate limiting + credits</div>
              <div>• Caching + CDN for audio</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
