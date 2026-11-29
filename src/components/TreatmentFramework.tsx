"use client";

import { useState } from "react";

const tabs = ["Biological", "Nervous System", "Psychological", "Relational"] as const;

const panels: Record<string, { title: string; desc: string; badge?: string }[]> = {
  Biological: [
    {
      title: "Medication Management",
      desc: "FDA-sourced drug info, interaction checkers, and side effect tracking — connected to real prescribing data, not WebMD summaries.",
      badge: "Arca FDA",
    },
    {
      title: "Sleep Architecture",
      desc: "Circadian rhythm protocols, sleep hygiene specific to bipolar, and tracking tools that show the sleep-mood connection in your own data.",
    },
    {
      title: "Nutrition & Movement",
      desc: "Evidence-based nutrition for mood stability, medication-aware exercise plans, and recipes that account for med side effects like weight gain.",
    },
  ],
  "Nervous System": [
    {
      title: "Window of Tolerance",
      desc: "Map your personal window, learn to widen it, and recognize when you're heading outside it — before an episode takes hold.",
    },
    {
      title: "Somatic Practices",
      desc: "Body-based regulation techniques: breathwork, grounding, vagal toning. What the research says actually works for nervous system regulation.",
    },
    {
      title: "Stress Response Mapping",
      desc: "Identify your unique stress signatures, track your nervous system state over time, and build a personalized de-escalation toolkit.",
    },
  ],
  Psychological: [
    {
      title: "Cognitive Patterns",
      desc: "Thought tracking through episodes — not generic CBT, but bipolar-specific cognitive restructuring that accounts for mood state.",
    },
    {
      title: "Identity & Meaning",
      desc: "Integrating diagnosis into your life story, grief processing, post-episode identity work, and finding meaning that survives mood cycles.",
    },
    {
      title: "Metacognition",
      desc: "Building the observer self that can watch mood shifts happen without getting swept away. The awareness that becomes your best early warning.",
    },
  ],
  Relational: [
    {
      title: "Communication Scripts",
      desc: "What to say when you're rapid cycling, how to explain a depressive episode, scripts for disclosure at work — practical language you can use.",
    },
    {
      title: "Partner & Family Guides",
      desc: "Resources designed for the people who love you. What they need to know, how they can help, and how to navigate episodes together.",
    },
    {
      title: "Repair Frameworks",
      desc: "Relationship repair after manic episodes, rebuilding trust, accountability conversations, and making amends without self-destruction.",
    },
  ],
};

export default function TreatmentFramework() {
  const [active, setActive] = useState<string>("Biological");

  return (
    <section id="framework" className="py-16 bg-charcoal text-[#E8E2DA]">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-gold">
            Treatment Framework
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-2.5 text-[#E8E2DA]">
            Four dimensions of getting better
          </h2>
          <p className="text-[#A89B8E] max-w-[560px] mx-auto">
            Real treatment isn&apos;t just medication. Our framework connects
            biological, nervous system, psychological, and relational approaches
            — with research behind each one.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white/[0.06] rounded-[10px] p-1 mb-8 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                active === t
                  ? "bg-sage text-white"
                  : "text-[#A89B8E] hover:text-[#E8E2DA]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Panel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {panels[active].map((card) => (
            <div
              key={card.title}
              className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-6"
            >
              <h4 className="text-[0.95rem] font-display font-bold mb-2 text-[#E8E2DA]">
                {card.title}
              </h4>
              <p className="text-[0.82rem] text-[#A89B8E] leading-snug">
                {card.desc}
              </p>
              {card.badge && (
                <span className="inline-flex items-center gap-1 mt-2.5 text-[0.72rem] font-semibold tracking-wide uppercase text-sage bg-sage/[0.15] px-2.5 py-1 rounded-full">
                  {card.badge}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
