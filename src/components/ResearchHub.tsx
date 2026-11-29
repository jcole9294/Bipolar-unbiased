const cards = [
  {
    title: "PubMed & Literature",
    desc: "Search 36+ million biomedical articles. We surface bipolar-relevant studies, translate the findings, and explain what they mean for your treatment.",
    badges: ["PubMed", "Consensus", "Scholar Gateway"],
    stats: [
      { value: "400M+", label: "papers searchable" },
      { value: "36M+", label: "PubMed indexed" },
    ],
  },
  {
    title: "FDA & Clinical Trials",
    desc: "Live access to FDA drug labels, approval histories, clinical trial data, and adverse event reports. Know exactly what the regulators know.",
    badges: ["Arca FDA", "ClinicalTrials.gov"],
    stats: [
      { value: "Real-time", label: "FDA data" },
      { value: "400K+", label: "clinical trials" },
    ],
  },
  {
    title: "Research Translator",
    desc: "Paste any study link or DOI. Our AI reads the full paper and gives you a plain-language summary — what they found, how strong the evidence is, and what it means for you.",
    badges: ["Claude AI", "Auto-cite"],
    stats: [],
  },
  {
    title: "Pattern Analytics",
    desc: "Your mood tracking, sleep data, and survey responses — analyzed with BigQuery to spot patterns you might miss. Anonymized and private.",
    badges: ["BigQuery", "Jotform"],
    stats: [],
  },
];

export default function ResearchHub() {
  return (
    <section id="research" className="py-16 bg-[#F3EDE4] dark:bg-[#282523]">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-sage">
            Live Research
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-2.5">
            Real science, translated for real people
          </h2>
          <p className="text-brown max-w-[560px] mx-auto">
            Connected to the world&apos;s largest medical databases — every claim
            links back to its source.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((c) => (
            <div
              key={c.title}
              className="bg-cream rounded-xl p-7 border border-brown/[0.08]"
            >
              <h3 className="font-display text-base font-bold mb-2">
                {c.title}
              </h3>
              <p className="text-sm text-brown mb-4 leading-relaxed">
                {c.desc}
              </p>
              <div className="flex gap-1.5 flex-wrap">
                {c.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 text-[0.72rem] font-semibold tracking-wide uppercase text-sage bg-sage-light px-2.5 py-1 rounded-full"
                  >
                    {b}
                  </span>
                ))}
              </div>
              {c.stats.length > 0 && (
                <div className="flex gap-5 mt-3.5 flex-wrap">
                  {c.stats.map((s) => (
                    <div key={s.label} className="text-sm text-brown">
                      <strong className="block text-xl font-display text-charcoal tabular-nums">
                        {s.value}
                      </strong>
                      {s.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
