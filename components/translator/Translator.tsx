"use client";

import { useState } from "react";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "bn", name: "Bengali" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "tr", name: "Turkish" },
] as const;

export default function Translator() {
  const [text, setText] = useState("");
  const [from, setFrom] = useState("en");
  const [to, setTo] = useState("bn");
  const [loading, setLoading] = useState(false);
  const [translated, setTranslated] = useState<string | null>(null);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
    setTranslated(null);
  };

  const handleTranslate = () => {
    // Step 8: replace with real API call
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setTranslated("[Translation will appear here]");
    }, 800);
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    setTranslated(null); // Clear old result when input changes
  };

  return (
    <div className="flex flex-col gap-5">
      {/* ── Language selector row ─────────────────────── */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">From</label>
          <select
            value={from}
            onChange={(e) => {
              setFrom(e.target.value);
              setTranslated(null);
            }}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm bg-white outline-none focus:border-black"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleSwap}
          className="mt-5 px-3 py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-50 transition"
          title="Swap languages"
          aria-label="Swap languages"
        >
          ⇄
        </button>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-400">To</label>
          <select
            value={to}
            onChange={(e) => {
              setTo(e.target.value);
              setTranslated(null);
            }}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm bg-white outline-none focus:border-black"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Source input ──────────────────────────────── */}
      <div className="flex flex-col gap-1">
        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Enter text to translate…"
          rows={6}
          maxLength={500}
          className="w-full resize-none rounded-xl border border-gray-200 bg-white p-4 text-base outline-none focus:border-black focus:ring-1 focus:ring-black transition"
        />
        <p className="text-xs text-gray-400 px-1">
          {text.length}/500 characters · Free via MyMemory API (no key needed)
        </p>
      </div>

      {/* ── Translate button ──────────────────────────── */}
      <button
        onClick={handleTranslate}
        disabled={loading || !text.trim() || from === to}
        className="self-start px-5 py-2 rounded-lg bg-black text-white text-sm font-medium disabled:opacity-40 hover:bg-gray-800 transition"
      >
        {loading ? "Translating…" : "Translate"}
      </button>

      {/* ── Output area ───────────────────────────────── */}
      {translated ? (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wide">
            Translation
          </p>
          <p className="text-base leading-relaxed whitespace-pre-wrap">
            {translated}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-200 p-10 text-center text-gray-400">
          <p className="text-sm">Translation will appear here.</p>
        </div>
      )}
    </div>
  );
}
