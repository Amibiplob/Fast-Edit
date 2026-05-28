"use client";

import { useState } from "react";
import TextEditor from "@/components/editor/TextEditor";
import Translator from "@/components/translator/Translator";

type Tab = "editor" | "translator" | "history";

const TABS: { id: Tab; label: string }[] = [
  { id: "editor", label: "Grammar & Spell Check" },
  { id: "translator", label: "Translator" },
  { id: "history", label: "History" },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("editor");

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Header ─────────────────────────────────────── */}
      <header className="border-b bg-white px-6 py-4">
        <h1 className="text-xl font-semibold tracking-tight">
          Fast Edit || Grammar Checker
        </h1>
        <p className="text-sm text-gray-400 mt-0.5">
          Free · No sign-up · AI-powered
        </p>
      </header>

      {/* ── Tab nav ────────────────────────────────────── */}
      <nav className="bg-white border-b px-6">
        <div className="flex">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-black text-black"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── Main content ───────────────────────────────── */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8">
        {activeTab === "editor" && <TextEditor />}

        {activeTab === "translator" && <Translator />}

        {activeTab === "history" && (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <p className="text-lg font-medium">No history yet</p>
            <p className="text-sm mt-1">
              Run a grammar check and your sessions will appear here.
            </p>
          </div>
        )}
      </main>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="border-t bg-white px-6 py-4 text-center text-xs text-gray-400">
        Free to use · No account needed · Powered by Claude AI
      </footer>
    </div>
  );
}
