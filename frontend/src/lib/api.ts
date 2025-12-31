import { API_BASE } from "./config";

export type ConvertResponse = { ok: boolean; url: string };
export type TtsResponse = { ok: boolean; url: string };
export type VoicePreset = { id: string; name: string; description: string; pitch: number };

async function parseError(res: Response) {
  const txt = await res.text().catch(() => "");
  try {
    const j = JSON.parse(txt);
    return j?.message || j?.error || txt || "Request failed";
  } catch {
    return txt || "Request failed";
  }
}

export async function fetchVoices(): Promise<VoicePreset[]> {
  const res = await fetch(`${API_BASE}/api/voices`);
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function convertAudio(file: File, pitch: number): Promise<ConvertResponse> {
  const fd = new FormData();
  fd.append("audio", file);
  fd.append("pitch", String(pitch));

  const res = await fetch(`${API_BASE}/api/convert`, { method: "POST", body: fd });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}

export async function tts(text: string): Promise<TtsResponse> {
  const res = await fetch(`${API_BASE}/api/tts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error(await parseError(res));
  return res.json();
}
