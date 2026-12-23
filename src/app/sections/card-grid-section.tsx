"use client";

import { useRef, useState } from "react";

type TourPackage = {
  description: string;
  title: string;
  label: string;
  imgSrc: string;
  alt: string;
  location: string;
  summary: string;
  category: "spiti" | "shimla-manali" | "chamba-kangra";
  categoryLabel: string;
};

type TourFilter = "all" | TourPackage["category"];

const filters: { id: TourFilter; label: string }[] = [
  { id: "all", label: "Himachal Pradesh Tours" },
  { id: "spiti", label: "Spiti Valley Tours" },
  { id: "shimla-manali", label: "Shimla & Manali" },
  { id: "chamba-kangra", label: "Chamba & Kangra" },
];

const iconPaths: Record<TourFilter, string> = {
  all: "M3 19 10 5l4 8 3-4 4 10H3Z",
  spiti: "M3 19 10 5l4 8 3-4 4 10H3Z",
  "shimla-manali": "M4 20V9l8-6 8 6v11M2 20h20M9 20v-6h6v6",
  "chamba-kangra": "M3 19 10 5l4 8 3-4 4 10H3ZM7 15h.01M16 16h.01",
};

export default function CardGridSection({
  tours,
}: {
  tours: TourPackage[];
}) {
  const [activeFilter, setActiveFilter] = useState<TourFilter>("all");
  const scrollerRef = useRef<HTMLDivElement>(null);

  const visibleTours = tours.filter((tour) => {
    if (activeFilter === "all") return true;
    return tour.category === activeFilter;
  });

  const scrollTours = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({
      left: direction * Math.max(scroller.clientWidth * 0.75, 300),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="tour-packages"
      className="bg-white py-9 sm:py-12"
      aria-labelledby="himachal-tours-title"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-[0.625rem] font-bold uppercase tracking-[0.16em] text-[#C9A84C]">
              Discover your next getaway
            </p>
            <h2
              className="mt-2 font-body text-2xl font-semibold leading-tight text-[#17231f] sm:text-3xl lg:text-4xl"
              id="himachal-tours-title"
            >
              Best tours of{" "}
              <span className="text-[#164033]">Himachal Pradesh</span>
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-6 text-[#68746e] md:block">
            Handpicked mountain escapes, treks, and valley journeys led by
            people who know Himachal.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <div
            aria-label="Filter Himachal tours"
            className="flex min-w-0 items-center gap-2 overflow-x-auto py-1 [scrollbar-width:none]"
            role="group"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  aria-pressed={isActive}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition sm:text-sm ${
                    isActive
                      ? "border-[#164033] bg-[#164033] text-white shadow-sm"
                      : "border-[#d7ddd9] bg-white text-[#34443c] hover:border-[#C9A84C] hover:text-[#164033]"
                  }`}
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  type="button"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d={iconPaths[filter.id]}
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                    />
                  </svg>
                  {filter.label}
                </button>
              );
            })}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              aria-label="Scroll tours left"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C9A84C] text-white transition hover:bg-[#164033] sm:h-10 sm:w-10"
              onClick={() => scrollTours(-1)}
              type="button"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </button>
            <button
              aria-label="Scroll tours right"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C9A84C] text-white transition hover:bg-[#164033] sm:h-10 sm:w-10"
              onClick={() => scrollTours(1)}
              type="button"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>

        <div
          aria-label="Himachal tours"
          className="mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none]"
          ref={scrollerRef}
          role="region"
        >
          {visibleTours.map((tour) => (
            <article
              className="w-[min(84vw,24.5rem)] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#dce2de] bg-white shadow-[0_4px_18px_rgba(22,64,51,0.07)] transition hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(22,64,51,0.13)] xl:w-[calc((100%_-_60px)_/_4)]"
              key={tour.title}
            >
              <div className="relative h-48 overflow-hidden sm:h-52">
                <img
                  alt={tour.alt}
                  className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
                  loading="lazy"
                  src={tour.imgSrc}
                />
                <span className="absolute right-3 top-3 rounded-full bg-[#C9A84C] px-3 py-1 text-[0.5625rem] font-bold uppercase tracking-[0.08em] text-white shadow-sm">
                  {tour.categoryLabel}
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <p className="flex items-center gap-1.5 text-xs text-[#68746e]">
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#C9A84C]"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  {tour.location}
                  <span aria-hidden="true" className="text-[#C9A84C]">
                    ·
                  </span>
                  {tour.description}
                </p>
                <h3 className="mt-2 font-body text-lg font-semibold leading-6 text-[#17231f]">
                  {tour.title}
                </h3>
                <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-[#68746e]">
                  {tour.summary}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#edf0ed] pt-3">
                  <div className="min-w-0">
                    <p className="text-[0.625rem] text-[#7b857f]">
                      Starting from
                    </p>
                    <p className="mt-0.5 truncate font-body text-base font-bold text-[#164033]">
                      {tour.label}
                    </p>
                  </div>
                  <a
                    className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#C9A84C] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#164033]"
                    href={`https://wa.me/919805607017?text=${encodeURIComponent(
                      `Hi Maya Tours, I would like to enquire about ${tour.title}.`,
                    )}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Book Now
                    <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24">
                      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
