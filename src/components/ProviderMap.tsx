"use client";

import { useState } from "react";

const filters = ["All", "Psychiatrists", "Therapists", "Support Groups"];

const results = [
  {
    type: "Psychiatrist",
    typeBg: "bg-sage-light text-sage",
    name: "Dr. Sarah Chen, MD",
    spec: "Bipolar I & II · Medication Management",
    addr: "Salt Lake City, UT · 12 mi",
    tags: ["Accepts insurance", "Telehealth"],
  },
  {
    type: "Therapist",
    typeBg: "bg-gold-light text-gold",
    name: "Michael Torres, LCSW",
    spec: "CBT · DBT · Bipolar-focused",
    addr: "Sandy, UT · 3 mi",
    tags: ["Evening hours", "Sliding scale"],
  },
  {
    type: "Support Group",
    typeBg: "bg-indigo-50 text-indigo-500",
    name: "DBSA Wasatch Front",
    spec: "Peer-led · Weekly meetings",
    addr: "Murray, UT · 8 mi",
    tags: ["Free", "In-person & virtual"],
  },
];

export default function ProviderMap() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <section id="providers" className="py-16 bg-[#F3EDE4] dark:bg-[#282523]">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-sage">
            Find Help Near You
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-2.5">
            Bipolar-experienced providers, mapped
          </h2>
          <p className="text-brown max-w-[560px] mx-auto">
            Search for psychiatrists, therapists, and support groups who actually
            specialize in bipolar — not just &quot;mood disorders&quot; on a
            Psychology Today profile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] rounded-2xl overflow-hidden border border-brown/10 bg-cream min-h-[420px]">
          {/* Sidebar */}
          <div className="p-5 border-b md:border-b-0 md:border-r border-brown/[0.08] flex flex-col gap-4 overflow-y-auto max-h-[460px]">
            {/* Search */}
            <div className="relative text-brown">
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              >
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.5 10.5L14 14" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="City, state, or zip code..."
                className="w-full py-2.5 pl-10 pr-3 border border-brown/15 rounded-lg text-sm font-body bg-cream text-charcoal outline-none focus:border-sage"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-1.5 flex-wrap">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                    activeFilter === f
                      ? "bg-sage-light text-sage border border-sage"
                      : "bg-[#F3EDE4] text-brown border border-transparent hover:border-brown/15"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="flex flex-col gap-3">
              {results.map((r) => (
                <div
                  key={r.name}
                  className="p-3.5 border border-brown/[0.08] rounded-lg cursor-pointer transition hover:border-sage hover:shadow-sm"
                >
                  <span
                    className={`inline-block text-[0.68rem] font-semibold tracking-wide uppercase px-2 py-0.5 rounded mb-1.5 ${r.typeBg}`}
                  >
                    {r.type}
                  </span>
                  <h4 className="text-sm font-semibold">{r.name}</h4>
                  <p className="text-xs text-brown">{r.spec}</p>
                  <p className="text-xs text-brown mt-0.5">{r.addr}</p>
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    {r.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[0.68rem] font-medium px-2 py-0.5 bg-[#F3EDE4] rounded text-brown"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative min-h-[280px] md:min-h-[400px]">
            <svg
              viewBox="0 0 600 400"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="600" height="400" className="fill-[#F3EDE4] dark:fill-[#282523]" />
              {/* Grid */}
              {[100, 200, 300].map((y) => (
                <line key={`h${y}`} x1="0" y1={y} x2="600" y2={y} stroke="currentColor" strokeOpacity="0.06" />
              ))}
              {[150, 300, 450].map((x) => (
                <line key={`v${x}`} x1={x} y1="0" x2={x} y2="400" stroke="currentColor" strokeOpacity="0.06" />
              ))}
              {/* Roads */}
              <path d="M0 180 Q150 170 300 190 Q450 210 600 195" stroke="currentColor" strokeOpacity="0.1" strokeWidth="3" fill="none" />
              <path d="M200 0 Q210 100 190 200 Q170 300 200 400" stroke="currentColor" strokeOpacity="0.1" strokeWidth="3" fill="none" />
              {/* Pins */}
              {[
                { x: 180, y: 150, color: "#7A9E7E" },
                { x: 350, y: 220, color: "#C5A55A" },
                { x: 280, y: 120, color: "#5A6BA3" },
                { x: 450, y: 170, color: "#7A9E7E" },
                { x: 130, y: 280, color: "#C5A55A" },
                { x: 500, y: 300, color: "#7A9E7E" },
              ].map((pin, i) => (
                <g key={i} transform={`translate(${pin.x},${pin.y})`}>
                  <circle r="14" fill={pin.color} opacity="0.15" />
                  <circle r="7" fill={pin.color} />
                  <circle r="2.5" fill="#fff" />
                </g>
              ))}
              {/* You marker */}
              <g transform="translate(300,250)">
                <circle r="22" fill="#C0392B" opacity="0.08">
                  <animate attributeName="r" values="22;30;22" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle r="6" fill="#C0392B" opacity="0.9" />
                <circle r="2" fill="#fff" />
              </g>
            </svg>

            {/* Legend */}
            <div className="absolute bottom-3.5 left-3.5 flex gap-3.5 bg-cream px-3.5 py-2 rounded-lg text-xs font-medium text-brown shadow-sm">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sage" /> Psychiatrist</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-gold" /> Therapist</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500" /> Support Group</span>
            </div>
            <div className="absolute bottom-3.5 right-3.5 text-[0.68rem] font-medium text-brown/70 bg-cream px-2.5 py-1 rounded shadow-sm">
              Powered by Mapbox
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
