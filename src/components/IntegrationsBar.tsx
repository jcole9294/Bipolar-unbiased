const integrations = [
  "PubMed",
  "Consensus (400M+ papers)",
  "Arca FDA & Trials",
  "Scholar Gateway",
  "Google Drive",
  "Jotform Surveys",
  "Canva Design",
  "Vercel Hosting",
  "BigQuery Analytics",
  "Claude AI",
  "Mapbox",
];

export default function IntegrationsBar() {
  return (
    <div className="bg-[#F3EDE4] dark:bg-[#282523] py-8 overflow-hidden">
      <div
        className="flex gap-10 items-center animate-scroll w-max"
        aria-hidden="true"
      >
        {[...integrations, ...integrations].map((name, i) => (
          <span
            key={i}
            className="flex items-center gap-2 text-sm font-medium text-brown/70 whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-sage" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
