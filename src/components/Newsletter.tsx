"use client";

export default function Newsletter() {
  return (
    <div className="max-w-[1120px] mx-auto px-4 my-12">
      <div className="bg-sage rounded-2xl p-8 md:p-12 text-center text-white">
        <h2 className="font-display text-2xl md:text-3xl font-bold mb-2 text-white">
          Stay grounded, stay informed
        </h2>
        <p className="text-white/80 mb-6">
          Weekly research translations, new tools, and community stories. No
          spam. Unsubscribe anytime.
        </p>
        <form
          className="flex flex-col sm:flex-row gap-2.5 max-w-[440px] mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="your@email.com"
            className="flex-1 py-3.5 px-4 border-2 border-white/30 rounded-xl bg-white/[0.12] text-white font-body text-[0.95rem] outline-none placeholder:text-white/60 focus:border-white min-w-0"
          />
          <button
            type="submit"
            className="bg-charcoal text-white py-3.5 px-6 rounded-xl font-semibold text-sm whitespace-nowrap hover:bg-charcoal/90 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
