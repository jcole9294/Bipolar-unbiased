"use client";

import { useState } from "react";

const chips = [
  "What is bipolar II?",
  "Medication comparison",
  "Sleep hygiene",
  "Crisis plan builder",
  "Latest research",
];

export default function Hero() {
  const [query, setQuery] = useState("");

  return (
    <section className="pt-16 pb-20 bg-gradient-to-br from-cream via-sage-light to-cream text-center">
      <div className="max-w-[820px] mx-auto px-4">
        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          <span className="inline-flex items-center gap-1.5 bg-cream border border-sage/25 px-3.5 py-1.5 rounded-full text-xs font-medium text-brown">
            Updated Nov 2026
          </span>
          <span className="inline-flex items-center gap-1.5 bg-cream border border-sage/25 px-3.5 py-1.5 rounded-full text-xs font-medium text-brown">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" />
            400M+ research papers connected
          </span>
          <span className="inline-flex items-center gap-1.5 bg-cream border border-sage/25 px-3.5 py-1.5 rounded-full text-xs font-medium text-brown">
            AI-powered tools
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-5xl font-bold mb-5 text-balance">
          Understanding bipolar disorder starts with understanding yourself
        </h1>
        <p className="text-lg text-brown max-w-[600px] mx-auto mb-8">
          Evidence-based resources, real research, and personalized tools — built
          by someone who lives it, backed by science that respects your
          intelligence.
        </p>

        {/* Search */}
        <div className="max-w-[640px] mx-auto relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything — 'lithium side effects', 'sleep and mood', 'telling my boss'..."
            className="w-full py-4 px-5 pr-14 border-2 border-sage/30 rounded-xl text-base font-body bg-cream text-charcoal outline-none focus:border-sage focus:ring-4 focus:ring-sage/15 transition placeholder:text-brown/50"
          />
          <button
            className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-sage text-white w-10 h-10 rounded-lg flex items-center justify-center hover:bg-sage-dark transition-colors"
            aria-label="Search"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="8" cy="8" r="5.5" />
              <path d="M12.5 12.5L16 16" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Chips */}
        <div className="flex flex-wrap justify-center gap-2 mt-3.5">
          {chips.map((c) => (
            <button
              key={c}
              onClick={() => setQuery(c)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-cream border border-brown/10 text-brown hover:border-sage hover:text-sage transition-colors"
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
