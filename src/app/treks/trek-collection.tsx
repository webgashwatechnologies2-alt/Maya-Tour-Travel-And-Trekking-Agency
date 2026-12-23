"use client";

import { useMemo, useState } from "react";

export type TrekCard = {
  slug: string;
  name: string;
  region: string;
  duration: string;
  difficulty: string;
  altitude: string;
  bestTime: string;
  features: { icon: string; title: string }[];
  price: string;
  description: string;
  image: string;
};

const galleryImages = [
  { src: "/assets/cloned/images/Bhrigu1.webp", alt: "Alpine scenery on the Bhrigu Lake trail" },
  { src: "/assets/cloned/images/Kailash-Trek.webp", alt: "Mountain landscape near Kinnaur Kailash" },
  { src: "/assets/cloned/images/Triund1.webp", alt: "Green Himalayan ridges along the Triund trail" },
  { src: "/assets/cloned/images/Pin-Parvati1.webp", alt: "High mountain terrain on the Pin Parvati route" },
  { src: "/assets/cloned/images/Parang1.webp", alt: "Open Trans-Himalayan landscape near Parang La" },
  { src: "/assets/cloned/images/Jalsu1.webp", alt: "Mountain valley on the Jalsu Pass trail" },
];

const featureIconPaths: Record<string, string> = {
  mountain: "M3 20 10 5l4 8 3-4 4 11H3Z",
  leaf: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10ZM2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",
  camera: "M14 4h-4l-2 3H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4l-2-3ZM12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
  temple: "m3 10 9-7 9 7M5 10v10m4-10v10m6-10v10m4-10v10M3 20h18M2 23h20",
};

export default function TrekCollection({ treks }: { treks: TrekCard[] }) {
  const [query, setQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState("All regions");
  const [activeDifficulty, setActiveDifficulty] = useState("All levels");

  const regions = useMemo(
    () => ["All regions", ...Array.from(new Set(treks.map((trek) => trek.region)))],
    [treks],
  );
  const difficulties = useMemo(
    () => ["All levels", ...Array.from(new Set(treks.map((trek) => trek.difficulty))).sort()],
    [treks],
  );
  const filteredTreks = treks.filter((trek) => {
    const searchableText = `${trek.name} ${trek.region} ${trek.difficulty} ${trek.description}`.toLowerCase();
    return (
      searchableText.includes(query.trim().toLowerCase()) &&
      (activeRegion === "All regions" || trek.region === activeRegion) &&
      (activeDifficulty === "All levels" || trek.difficulty === activeDifficulty)
    );
  });

  return (
    <>
      <section id="trek-list" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
                Find your next adventure
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#173329] sm:text-4xl">
                Explore all treks
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#68766e]">
                Browse trails by region or difficulty, or search for a trek that feels right for you.
              </p>
            </div>
            <p className="text-sm font-semibold text-[#52655b]" aria-live="polite">
              Showing {filteredTreks.length} of {treks.length} treks
            </p>
          </div>

          <div className="mt-7 grid gap-3 bg-[#eeeeee] p-3 sm:grid-cols-2 sm:p-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(180px,0.7fr)_minmax(180px,0.7fr)] lg:items-center lg:px-6 lg:py-4">
            <label className="relative min-w-0">
              <span className="sr-only">Search treks</span>
              <svg
                aria-hidden="true"
                className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#758078]"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                <path d="m16 16 4.5 4.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a trek, region, or difficulty..."
                className="h-12 w-full rounded-md border border-white bg-white pl-11 pr-4 text-sm text-[#173329] outline-none transition placeholder:text-[#929b95] focus:border-[#a88639] focus:ring-2 focus:ring-[#C9A84C]/20"
              />
            </label>
            <label className="sr-only" htmlFor="region-filter">Filter by region</label>
            <select
              id="region-filter"
              value={activeRegion}
              onChange={(event) => setActiveRegion(event.target.value)}
              className="h-12 w-full min-w-0 rounded-md border border-white bg-white px-4 text-sm text-[#42564c] outline-none focus:border-[#a88639] focus:ring-2 focus:ring-[#C9A84C]/20"
            >
              {regions.map((region) => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="difficulty-filter">Filter by difficulty</label>
            <select
              id="difficulty-filter"
              value={activeDifficulty}
              onChange={(event) => setActiveDifficulty(event.target.value)}
              className="h-12 w-full min-w-0 rounded-md border border-white bg-white px-4 text-sm text-[#42564c] outline-none focus:border-[#a88639] focus:ring-2 focus:ring-[#C9A84C]/20"
            >
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>{difficulty}</option>
              ))}
            </select>
          </div>

          {filteredTreks.length > 0 ? (
            <div className="mt-7 grid gap-5">
              {filteredTreks.map((trek) => {
                const message = encodeURIComponent(
                  `Hi Maya Tours, I would like to know more about the ${trek.name}.`,
                );

                return (
                  <article
                    key={trek.slug}
                    className="group grid min-w-0 gap-5 border-b border-[#e6e8e9] py-6 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-cols-[minmax(250px,360px)_minmax(0,1fr)_minmax(220px,260px)] lg:gap-7 lg:py-8"
                  >
                    <a
                      href={`/treks/${trek.slug}`}
                      className="relative block aspect-[1.84/1] min-w-0 overflow-hidden bg-[#e6e9e9] sm:h-full sm:min-h-[13rem] sm:aspect-auto lg:min-h-[12.2rem]"
                      aria-label={`View ${trek.name}`}
                    >
                      <img
                        src={trek.image}
                        alt={trek.name}
                        loading="lazy"
                        style={{borderRadius: '20px'}}
                        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </a>

                    <div className="flex min-w-0 flex-col justify-center">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#c4475c]">
                        {trek.duration} trek <span className="mx-1 text-[#d8a6ad]">|</span>
                        <span className="text-[#92999c]">{trek.difficulty}</span>
                      </p>
                      <h3 className="mt-2 text-lg font-medium leading-snug text-[#1b2428] sm:text-xl">
                        <a href={`/treks/${trek.slug}`} className="transition hover:text-[#C9A84C]">
                          {trek.name}
                        </a>
                      </h3>
                      <p className="mt-1 text-xs text-[#818a8d]">
                        {trek.region}, Himachal Pradesh
                      </p>
                      <ul className="mt-3 list-disc space-y-1 pl-4 text-xs leading-5 text-[#788185] marker:text-[#25363d]">
                        <li>{trek.description}</li>
                      </ul>
                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-3 border-t border-[#edf0f0] pt-4">
                        <div className="flex min-w-0 items-center gap-2">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d5dcde] text-[#657176]">
                            <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                              <path d={featureIconPaths.mountain} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            </svg>
                          </span>
                          <span className="max-w-28 text-[9px] font-medium uppercase leading-3 text-[#536168]">
                            Altitude · {trek.altitude}
                          </span>
                        </div>
                        {trek.features.slice(0, 2).map((feature) => (
                          <div key={feature.title} className="flex min-w-0 items-center gap-2">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d5dcde] text-[#657176]">
                              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                                <path
                                  d={featureIconPaths[feature.icon] ?? featureIconPaths.mountain}
                                  stroke="currentColor"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="1.5"
                                />
                              </svg>
                            </span>
                            <span className="max-w-28 text-[9px] font-medium uppercase leading-3 text-[#536168]">
                              {feature.title}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex min-w-0 flex-col justify-center border-t border-[#e6e8e9] pt-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:col-span-1 lg:flex-col lg:items-stretch lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                      <div className="flex items-start justify-between gap-3 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#e2405b]">
                        <span>Best time</span>
                        <span className="text-[#7f8a8e]">Custom trip planning</span>
                      </div>
                      <p className="mt-2 text-xs font-medium uppercase tracking-[0.05em] text-[#27363b]">
                        {trek.bestTime}
                      </p>
                      <div className="mt-3 border-t border-[#e6e8e9] pt-3">
                        <p className="text-xl font-semibold text-[#C9A84C]">{trek.price}</p>
                        <p className="mt-1 text-xs text-[#C9A84C]">
                          {trek.price === "Price on request" ? "Ask for current availability" : `Starting from ${trek.region}`}
                        </p>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-3 sm:justify-end lg:flex-col lg:items-stretch">
                        <a
                          href={`/treks/${trek.slug}`}
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#C9A84C] px-5 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-[#C9A84C]"
                        >
                          See trip details <span aria-hidden="true">➜</span>
                        </a>
                        <a
                          href={`https://wa.me/919805607017?text=${message}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#59666b] underline decoration-[#c6ced0] underline-offset-4 transition hover:text-[#C9A84C]"
                        >
                          Enquire on WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-dashed border-[#d6cbbb] bg-white/70 px-6 py-14 text-center">
              <h3 className="text-lg font-semibold text-[#173329]">No treks match those filters</h3>
              <p className="mt-2 text-sm text-[#68766e]">Try another search or clear your filters to see all available treks.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveRegion("All regions");
                  setActiveDifficulty("All levels");
                }}
                className="mt-5 rounded-full bg-[#173f32] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#C9A84C]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-[#e8dfd1] bg-[#fffdf9] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-6 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
              A glimpse of the trail
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#173329] sm:text-3xl">
              Moments from the mountains
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {galleryImages.map((image) => (
              <div key={image.src} className="group aspect-[4/3] overflow-hidden rounded-xl bg-[#e6e1d7]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
