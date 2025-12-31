import React, { useCallback, useRef } from "react";
import { Upload } from "lucide-react";

export function Dropzone({
  value,
  onChange,
  accept = "audio/*",
  hint = "Drop your audio file here, or click to browse",
}: {
  value: File | null;
  onChange: (f: File | null) => void;
  accept?: string;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const onPick = useCallback(() => inputRef.current?.click(), []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const f = e.dataTransfer.files?.[0];
      if (f) onChange(f);
    },
    [onChange]
  );

  return (
    <div
      className="card cursor-pointer p-5 transition hover:border-slate-700/80"
      onClick={onPick}
      onDragOver={(e) => e.preventDefault()}
      onDrop={onDrop}
      role="button"
      tabIndex={0}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/70 border border-slate-800/70">
          <Upload className="h-5 w-5 text-slate-200" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-bold">{value ? value.name : "Upload audio"}</div>
          <div className="muted text-sm">{value ? `${Math.round(value.size / 1024)} KB` : hint}</div>
        </div>
        <div className="btn btn-ghost">Browse</div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}
