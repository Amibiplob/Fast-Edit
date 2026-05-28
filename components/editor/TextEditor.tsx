"use client";

import { useState } from "react";

// ── Types (will be moved to types/index.ts in Step 4) ─────
interface GrammarError {
  type: "spelling" | "grammar" | "punctuation";
  original: string;
  suggestion: string;
  explanation: string;
}

interface CheckResult {
  corrected: string;
  errors: GrammarError[];
}

// ── Badge colours per error type ─────────────────────────
const TYPE_STYLE: Record<GrammarError["type"], string> = {
  spelling: "bg-red-100 text-red-700",
  grammar: "bg-orange-100 text-orange-700",
  punctuation: "bg-purple-100 text-purple-700",
};

export default function TextEditor() {
  const [text, setText] = useState("");

  // These will be replaced by real hooks in Step 4–5
  const [checkResult, setCheckResult] = useState<CheckResult | null>(null);
  const [checkLoading, setCheckLoading] = useState(false);
  const [summarizeLoading, setSummarizeLoading] = useState(false);

  // ── Derived stats ────────────────────────────────────────
  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;

  // ── Placeholder handlers (wired up in Step 4+) ──────────
  const handleCheck = () => {
    // Step 4: replace with real API call
    setCheckLoading(true);
    setTimeout(() => {
      setCheckLoading(false);
      // Fake result so you can see the UI shape
      setCheckResult({
        corrected: text,
        errors: [
          {
            type: "spelling",
            original: "somthing",
            suggestion: "something",
            explanation: '"somthing" is misspelled.',
          },
          {
            type: "grammar",
            original: "i will",
            suggestion: "I will",
            explanation: 'The pronoun "I" should be capitalized.',
          },
        ],
      });
    }, 1200);
  };

  const handleSummarize = () => {
    // Step 7: replace with real API call
    setSummarizeLoading(true);
    setTimeout(() => setSummarizeLoading(false), 1000);
  };

  const handleApplyCorrection = () => {
    if (checkResult?.corrected) {
      setText(checkResult.corrected);
      setCheckResult(null);
    }
  };

  const handleClear = () => {
    setText("");
    setCheckResult(null);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* ── Textarea ──────────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your text here..."
          rows={10}
          className="w-full resize-none rounded-xl border border-gray-200 bg-white p-4 text-base leading-relaxed outline-none focus:border-black focus:ring-1 focus:ring-black transition"
        />
        {/* Stats */}
        <div className="flex gap-4 px-1 text-xs text-gray-400">
          <span>
            {wordCount} {wordCount === 1 ? "word" : "words"}
          </span>
          <span>{charCount} characters</span>
        </div>
      </div>

      {/* ── Toolbar ───────────────────────────────────── */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleCheck}
          disabled={checkLoading || text.trim().length === 0}
          className="px-5 py-2 rounded-lg bg-black text-white text-sm font-medium disabled:opacity-40 hover:bg-gray-800 transition"
        >
          {checkLoading ? "Checking…" : "Check Grammar & Spelling"}
        </button>

        <button
          onClick={handleSummarize}
          disabled={summarizeLoading || text.trim().length < 50}
          className="px-5 py-2 rounded-lg border border-gray-200 text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition"
        >
          {summarizeLoading ? "Summarizing…" : "Summarize"}
        </button>

        {checkResult && (
          <button
            onClick={handleApplyCorrection}
            className="px-5 py-2 rounded-lg border border-green-300 text-green-700 text-sm font-medium hover:bg-green-50 transition"
          >
            Apply All Corrections
          </button>
        )}

        <button
          onClick={handleClear}
          disabled={text.length === 0}
          className="px-5 py-2 rounded-lg border border-gray-200 text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition"
        >
          Clear
        </button>
      </div>

      {/* ── Results panel ─────────────────────────────── */}
      {checkResult ? (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="text-sm font-semibold mb-4">
            {checkResult.errors.length === 0
              ? "✓ No issues found"
              : `${checkResult.errors.length} issue${checkResult.errors.length > 1 ? "s" : ""} found`}
          </h2>

          {checkResult.errors.length > 0 && (
            <ul className="flex flex-col gap-3">
              {checkResult.errors.map((err, i) => (
                <li
                  key={i}
                  className="flex flex-col gap-1 rounded-lg border border-gray-100 p-3"
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_STYLE[err.type]}`}
                    >
                      {err.type}
                    </span>
                    <span className="text-sm">
                      <span className="line-through text-gray-400">
                        {err.original}
                      </span>
                      <span className="mx-2 text-gray-300">→</span>
                      <span className="font-medium">{err.suggestion}</span>
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 ml-1">
                    {err.explanation}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-200 p-10 text-center text-gray-400">
          <p className="text-sm">
            Grammar and spelling results will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
