const cards = [
  {
    emoji: "🤝",
    title: "Partner's Guide",
    desc: "Understanding episodes, communication tools, and how to take care of yourself while supporting them.",
  },
  {
    emoji: "👨‍👩‍👧",
    title: "Family Education",
    desc: "What bipolar actually is, how to talk about it, recognizing warning signs, and building a family support plan.",
  },
  {
    emoji: "💬",
    title: "When They Won't Get Help",
    desc: "The hardest situation. Boundaries, anosognosia explained, legal options, and caring for yourself in the meantime.",
  },
];

export default function FamilyFriends() {
  return (
    <section id="family" className="py-16 bg-gold-light">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-sage">
            For Those Who Love Someone With Bipolar
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-2.5">
            Family & friends start here
          </h2>
          <p className="text-brown max-w-[560px] mx-auto">
            You didn&apos;t get a diagnosis, but you live with its effects.
            These resources are built specifically for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((c) => (
            <div
              key={c.title}
              className="bg-cream rounded-xl p-6 text-center border border-brown/[0.08]"
            >
              <div className="text-2xl mb-3">{c.emoji}</div>
              <h3 className="font-display text-base font-bold mb-1.5">
                {c.title}
              </h3>
              <p className="text-sm text-brown">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
