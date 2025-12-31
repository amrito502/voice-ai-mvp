import React from "react";
import { NavLink } from "react-router-dom";
import { LayoutGrid, Mic, Sparkles } from "lucide-react";
import { Logo } from "./Logo";

const linkBase = "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition";
const linkActive = "bg-slate-900/60 border border-slate-800/70";
const linkIdle = "text-slate-200/80 hover:text-slate-50 hover:bg-slate-900/40";

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/60 bg-slate-950/70 backdrop-blur">
      <div className="container-max flex items-center justify-between py-3">
        <Logo />
        <nav className="flex items-center gap-2">
          <NavLink
            to="/"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}
          >
            <Mic className="h-4 w-4" /> Convert
          </NavLink>
          <NavLink
            to="/tts"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}
          >
            <Sparkles className="h-4 w-4" /> TTS
          </NavLink>
          <NavLink
            to="/library"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkIdle}`}
          >
            <LayoutGrid className="h-4 w-4" /> Presets
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
