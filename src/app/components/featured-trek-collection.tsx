const featuredTreks = [
  {
    region: "Shimla",
    title: "Churdhar Trek",
    subtitle: "Sacred Summit & Pine Ridges",
    description:
      "A sacred summit trail through pine forests and open Himalayan ridges.",
    image: "/assets/cloned/images/churdhar.webp",
    duration: "2-3 Days",
    highlights: "Local Guide · Custom Pace",
  },
  {
    region: "Kinnaur",
    title: "Kinnaur Kailash Trek",
    subtitle: "High-Altitude Himalayan Circuit",
    description:
      "A powerful high-altitude journey through dramatic Kinnaur landscapes.",
    image: "/assets/cloned/images/Kailash-Trek.webp",
    duration: "7-8 Days",
    highlights: "Expedition Support · Local Guide",
  },
  {
    region: "Dhauladhar",
    title: "Triund & Indrahar Pass",
    subtitle: "Alpine Ridge & Mountain Pass",
    description:
      "A complete ridge experience from accessible trails to a high mountain pass.",
    image: "/assets/cloned/images/Indrahar-Trekking.webp",
    duration: "3-5 Days",
    highlights: "Small Group · Scenic Camps",
  },
];

function ArrowIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

/** Featured Himalayan trek collection section. */
export default function FeaturedTrekCollection() {
  return (
    <section
      className="relative overflow-hidden border-t border-solid border-t-[#e5dccf] bg-[#f8f3ea] py-16 sm:py-20 lg:py-24"
      aria-labelledby="featured-trek-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[#bd8732]/[0.08] blur-3xl"
      />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-6 border-b border-[#e3d9c8] pb-8 lg:flex-row lg:items-end lg:justify-between lg:pb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-7 bg-[#BD8732]" aria-hidden="true" />
              <span className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#BD8732] sm:text-xs">
                Guided Himalayan Trails
              </span>
            </div>

            <h2
              className="mt-3.5 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-[2.375rem]"
              data-component="heading"
              id="featured-trek-title"
            >
              Himalayan Paths, Stories to Carry Home.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:max-w-md lg:items-end lg:text-right">
            <p className="text-sm leading-6 text-[#5f5447] sm:text-[0.9375rem] sm:leading-7">
              Walk with local guides through sacred summits, high passes, alpine
              lakes and quiet mountain ridges across Himachal Pradesh.
            </p>
          </div>
        </div>

        {/* Trek Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {featuredTreks.map((trek) => {
            const message = encodeURIComponent(
              `Hi Maya Tour and Travel, I want details and availability for the ${trek.title}.`,
            );

            return (
              <article
                className="group flex flex-col overflow-hidden rounded-[22px] border border-[#e2d9cb] bg-white shadow-[0_12px_32px_rgba(22,64,51,0.06)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#BD8732]/45 hover:shadow-[0_22px_48px_rgba(22,64,51,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                key={trek.title}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#164033]/10">
                  <img
                    alt={trek.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    loading="lazy"
                    src={trek.image}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0d261f]/80 via-[#0d261f]/15 to-transparent"
                  />

                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/20 bg-[#102f27]/85 px-3.5 py-1.5 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-[#f3d58a] backdrop-blur-sm">
                    {trek.duration}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[0.625rem] font-bold uppercase tracking-[0.14em] text-[#164033] shadow-sm">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#BD8732]"
                        aria-hidden="true"
                      />
                      {trek.region}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.625rem] font-bold uppercase tracking-[0.14em] text-[#BD8732]">
                    {trek.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-body text-xl font-semibold leading-snug text-[#164033]">
                    {trek.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-[#5f5447]">
                    {trek.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#efe9df] pt-4">
                    <span className="text-[0.6875rem] font-semibold text-[#6b5f52]">
                      {trek.highlights}
                    </span>
                    <a
                      className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-[#164033] px-4 py-2.5 text-[0.625rem] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#BD8732] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164033]"
                      href={`https://wa.me/919805607017?text=${message}`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      Enquire
                      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Custom-Pace Note & CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#e2d9cb] bg-white/80 px-5 py-4 backdrop-blur-xs sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#BD8732]"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold tracking-wide text-[#4f463b] sm:text-[0.8125rem]">
              All treks can be customized around your pace, dates, and group size.
            </p>
          </div>
          <a
            className="group/all inline-flex shrink-0 items-center gap-2 rounded-full bg-[#BD8732] px-5 py-2.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#164033] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD8732]"
            href="/treks"
          >
            Explore All Treks
            <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
