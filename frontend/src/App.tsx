import React, { useCallback, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { NavBar } from "./components/NavBar";
import { Toast } from "./components/Toast";
import { ConvertPage } from "./pages/ConvertPage";
import { TtsPage } from "./pages/TtsPage";
import { LibraryPage } from "./pages/LibraryPage";

export default function App() {
  const [toast, setToast] = useState<string>("");

  const onToast = useCallback((m: string) => setToast(m), []);

  return (
    <div className="min-h-screen">
      <NavBar />

      <Routes>
        <Route path="/" element={<ConvertPage onToast={onToast} />} />
        <Route path="/tts" element={<TtsPage onToast={onToast} />} />
        <Route path="/library" element={<LibraryPage onToast={onToast} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <footer className="border-t border-slate-900/60">
        <div className="container-max py-8 text-sm text-slate-300/80">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>© {new Date().getFullYear()} Voice Studio MVP</div>
            <div className="text-slate-400">
              API: http://localhost:8000 • AI: http://localhost:8001
            </div>
          </div>
        </div>
      </footer>

      {toast ? <Toast message={toast} onClose={() => setToast("")} /> : null}
    </div>
  );
}
