"use client";

import { useState } from "react";
import { RotateCcw, AlertTriangle, X, ArrowRight } from "lucide-react";

import { useMissionStore } from "../_store/Misson";

export default function ResetMissions() {
  const resetMissions = useMissionStore((state) => state.resetMissions);

  const [showConfirm, setShowConfirm] = useState(false);

  const handleReset = () => {
    resetMissions();
    setShowConfirm(false);
  };

  return (
    <div className="relative flex w-full justify-start">
      <div className="relative">
        {/* Reset Button */}

        <button
          type="button"
          onClick={() => setShowConfirm((prev) => !prev)}
          aria-expanded={showConfirm}
          className={`group flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all duration-200 ${
            showConfirm
              ? "border-red-500/40 bg-red-500/10 text-red-500"
              : "border-border bg-background/70 text-muted hover:border-red-500/40 hover:text-red-500"
          }`}
        >
          <RotateCcw
            size={15}
            className={`transition-transform duration-300 ${
              showConfirm ? "-rotate-45" : "group-hover:-rotate-45"
            }`}
          />
        </button>

        {/* Expandable Panel */}
        <div
          className={`absolute left-0 top-full z-40 mt-3 w-72 max-w-[calc(100vw-2rem)] origin-top-left transition-all duration-300 ${
            showConfirm
              ? "visible translate-y-0 scale-100 opacity-100"
              : "invisible -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
            {/* Panel Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-lg bg-red-500/10 text-red-500">
                  <AlertTriangle size={16} />
                </div>

                <span className="text-sm font-semibold text-foreground">
                  Reset Progress
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                aria-label="Close"
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-muted/10 hover:text-foreground"
              >
                <X size={15} />
              </button>
            </div>

            {/* Panel Content */}
            <div className="p-4">
              <p className="text-xs leading-6 text-muted">
                This will reset all your completed missions. Your progress
                cannot be recovered afterward.
              </p>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 rounded-lg border border-border px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted/10"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-500 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-red-600"
                >
                  Reset
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
