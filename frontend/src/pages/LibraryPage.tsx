import React, { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { fetchVoices, VoicePreset } from "../lib/api";

export function LibraryPage({ onToast }: { onToast: (m: string) => void }) {
  const [voices, setVoices] = useState<VoicePreset[]>([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetchVoices()
      .then((v) => setVoices(v))
      .catch(() => onToast("Failed to load presets."));
  }, [onToast]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return voices;
    return voices.filter((v) => (v.name + " " + v.description).toLowerCase().includes(s));
  }, [voices, q]);

  return (
    <div className="container-max py-10">
      <div className="card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-blue-300/90">Preset Library</div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight">Browse voice presets</h1>
            <p className="muted mt-2 text-sm">For now, presets map to pitch settings. Later you can map to real models.</p>
          </div>

          <div className="w-full sm:w-72">
            <div className="label mb-2">Search</div>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input className="input pl-9" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g., deep" />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => (
            <div key={v.id} className="rounded-2xl border border-slate-800/70 bg-slate-950/20 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-extrabold">{v.name}</div>
                  <div className="muted mt-1 text-sm">{v.description}</div>
                </div>
                <div className="rounded-xl border border-slate-800/70 bg-slate-950/40 px-3 py-1 text-xs font-bold">
                  {v.pitch >= 0 ? "+" : ""}{v.pitch} st
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="muted mt-10 text-center text-sm">No presets found.</div>
        ) : null}
      </div>
    </div>
  );
}
