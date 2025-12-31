import React from "react";

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 shadow-soft" />
      <div className="leading-tight">
        <div className="text-sm font-extrabold tracking-tight">Voice Studio</div>
        <div className="text-[11px] text-slate-300/80">Convert • TTS • Presets</div>
      </div>
    </div>
  );
}
