const tools = [
  {
    title: "Crisis Plan Builder",
    desc: "Build a personalized crisis plan with your warning signs, contacts, medications, and de-escalation steps. Share it with your care team.",
  },
  {
    title: "Mood Pattern Tracker",
    desc: "Log daily moods, sleep, medication, and energy. AI spots trends and correlations you can share with your psychiatrist.",
  },
  {
    title: "Medication Lookup",
    desc: "Search FDA-approved medications with real prescribing info, side effect data, and what bipolar-specific research says about each one.",
  },
  {
    title: "Reading Path Generator",
    desc: "Tell us where you are — newly diagnosed, in a mixed episode, supporting someone — and get a customized reading order through our content.",
  },
  {
    title: "Survey & Self-Assessment",
    desc: "Validated screening tools and custom wellness surveys. Track your responses over time and share reports with your provider.",
  },
  {
    title: "Provider Finder",
    desc: "Search for bipolar-experienced psychiatrists, therapists, and support groups near you with real reviews and insurance info.",
  },
  {
    title: "Treatment Plan Builder",
    desc: "Build a holistic plan across all four treatment dimensions — biological, nervous system, psychological, and relational — with research backing each piece.",
  },
  {
    title: "Smart Content Search",
    desc: "Ask questions in plain language. Our AI searches across all 57+ articles, every research paper, and the FDA database to find your answer.",
  },
];

export default function AITools() {
  return (
    <section id="tools" className="py-16">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-sage">
            AI-Powered Tools
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-2.5">
            Tools that do the work for you
          </h2>
          <p className="text-brown max-w-[560px] mx-auto">
            Built with the latest AI, connected to real medical databases — not
            chatbot advice.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((t) => (
            <div
              key={t.title}
              className="bg-[#F3EDE4] dark:bg-[#282523] rounded-xl p-6 border border-brown/[0.06] transition hover:border-sage"
            >
              <div className="w-9 h-9 rounded-lg bg-sage-light flex items-center justify-center mb-3.5 text-sage">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="9" cy="9" r="6.5" />
                  <path d="M9 5v4l3 2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-[0.95rem] font-semibold mb-1.5">{t.title}</h3>
              <p className="text-[0.82rem] text-brown leading-snug">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
