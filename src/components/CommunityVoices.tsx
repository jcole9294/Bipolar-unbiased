const voices = [
  {
    quote:
      "I spent years feeling like every piece of information was either dumbed down or written for clinicians. This is the first place that treated me like an intelligent adult who also happens to have bipolar.",
    cite: "Community member, diagnosed BP-II, 2019",
  },
  {
    quote:
      "The crisis plan builder alone is worth it. My therapist was impressed I brought in something so organized. Printed it and put it on my fridge.",
    cite: "Community member, diagnosed BP-I, 2021",
  },
  {
    quote:
      "As a partner, I never knew where to look. The family section finally gave me language for what we go through. It's like someone wrote it who actually understood.",
    cite: "Partner of someone with BP-I",
  },
];

export default function CommunityVoices() {
  return (
    <section className="py-16">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-widest uppercase text-sage">
            Community Voices
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-2">
            You&apos;re not reading this alone
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {voices.map((v, i) => (
            <div
              key={i}
              className="bg-[#F3EDE4] dark:bg-[#282523] rounded-xl p-7 border-l-[3px] border-sage"
            >
              <blockquote className="font-display italic text-base leading-relaxed mb-3.5">
                &ldquo;{v.quote}&rdquo;
              </blockquote>
              <cite className="not-italic text-sm text-brown">— {v.cite}</cite>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
