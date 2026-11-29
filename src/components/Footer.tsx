const footerLinks = {
  Learn: ["Content Pillars", "Treatment Framework", "Medication Database", "Research Library"],
  Tools: ["Crisis Plan Builder", "Mood Tracker", "Research Translator", "Self-Assessments"],
  Community: ["Family & Friends", "Share Your Story", "About Jason", "Contact"],
};

export default function Footer() {
  return (
    <footer className="border-t border-brown/10 py-12">
      <div className="max-w-[1120px] mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-display text-base font-bold mb-2.5">
              Bipolar Unbiased
            </div>
            <p className="text-sm text-brown leading-relaxed">
              Evidence-based bipolar disorder resources, built by someone who
              lives it. Every claim sourced. Every tool research-backed. No
              judgment, just science and lived experience.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-brown mb-3.5">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-brown hover:text-sage transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-brown/[0.08] flex flex-wrap justify-between items-center gap-3 text-xs text-brown">
          <span>&copy; 2026 Bipolar Unbiased. Built with care.</span>
          <div className="flex items-center gap-2 flex-wrap">
            Powered by
            {["Vercel", "Supabase", "Claude AI"].map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1 bg-[#F3EDE4] dark:bg-[#282523] px-2 py-0.5 rounded text-xs font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
