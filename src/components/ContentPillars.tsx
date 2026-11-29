const pillars = [
  {
    icon: "🧬",
    bg: "bg-sage-light",
    title: "Body Knows Things",
    desc: "Somatic experience, nervous system science, medication realities, sleep architecture, and the physical intelligence your body already has.",
    tag: "12 articles · 3 tools",
  },
  {
    icon: "🧠",
    bg: "bg-gold-light",
    title: "Mind Has Patterns",
    desc: "Cognitive restructuring, thought patterns through episodes, metacognition, and building the awareness that becomes your early warning system.",
    tag: "10 articles · 2 tools",
  },
  {
    icon: "✨",
    bg: "bg-purple-100",
    title: "Spirit Has Questions",
    desc: "Existential weight of diagnosis, meaning-making, spiritual practices that survive episodes, and the deeper questions bipolar forces you to ask.",
    tag: "8 articles · 1 tool",
  },
  {
    icon: "👥",
    bg: "bg-sky-100",
    title: "Relationships as Testing Ground",
    desc: "Communication scripts, boundary frameworks, partner guides, parenting with bipolar, navigating disclosure, and repair after episodes.",
    tag: "9 articles · 4 tools",
  },
  {
    icon: "📖",
    bg: "bg-orange-50",
    title: "Bipolar for Beginners",
    desc: "Just diagnosed? Start here. Plain-language explanations of types, episodes, medications, and what to expect — no jargon, no judgment.",
    tag: "10 articles · 5 tools",
  },
  {
    icon: "🌍",
    bg: "bg-indigo-50",
    title: "One Experience, Many Languages",
    desc: "Cultural perspectives on mental health, naming experiences across traditions, and understanding how identity shapes your relationship with bipolar.",
    tag: "8 articles · 2 tools",
  },
];

export default function ContentPillars() {
  return (
    <section id="pillars" className="py-16">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-sage">
            Explore by Theme
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-2.5">
            Six ways in, one honest conversation
          </h2>
          <p className="text-brown max-w-[560px] mx-auto">
            Every post, resource, and tool maps to these pillars — start
            wherever feels right.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="bg-cream border border-brown/[0.08] rounded-xl p-7 cursor-pointer transition hover:shadow-md hover:-translate-y-0.5"
            >
              <div
                className={`w-11 h-11 rounded-[10px] flex items-center justify-center mb-4 text-xl ${p.bg}`}
              >
                {p.icon}
              </div>
              <h3 className="font-display text-lg font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-brown leading-relaxed">{p.desc}</p>
              <span className="inline-block mt-3.5 text-xs font-semibold text-sage tracking-wide">
                {p.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
