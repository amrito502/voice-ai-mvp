import React, { useEffect } from "react";
import { X } from "lucide-react";

export function Toast({
  message,
  onClose,
}: {
  message: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[92vw] max-w-md">
      <div className="card p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-bold">Notice</div>
            <div className="muted mt-1 text-sm">{message}</div>
          </div>
          <button className="btn btn-ghost px-2 py-2" onClick={onClose} aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
