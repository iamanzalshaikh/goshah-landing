"use client";

import { ChevronUp } from "lucide-react";

export function ScrollTopFab() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <button
        aria-label="Scroll to top"
        className="group flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-emerald-600 shadow-lg transition-all duration-300 hover:-translate-y-1 focus:outline-none dark:border-gray-700 dark:bg-gray-800"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ChevronUp className="h-5 w-5 transition-transform group-hover:scale-125" />
      </button>
    </div>
  );
}

