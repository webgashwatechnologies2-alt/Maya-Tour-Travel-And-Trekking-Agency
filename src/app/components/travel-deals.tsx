"use client";

import { useEffect, useRef, useState } from "react";

const offers = [
  {
    description: "7N/8D",
    title: "Winter Spiti Road Trip 2026–27",
    label: "Price on request",
    image: "/assets/cloned/images/spiti-valleyroadtrip.webp",
    alt: "Winter scenery along a Spiti Valley road trip",
    tag: "WINTER ROAD TRIP",
    href: "/winter-spiti",
    actionLabel: "View itinerary",
    pricingLabel: "Package price",
    priceSuffix: "",
  },
  {
    description: "6D/5N",
    title: "Himachal Heritage & Snow",
    label: "₹ 18,999",
    image: "/assets/cloned/images/shimlasnow.webp",
    alt: "Snow-covered peaks above a Himalayan mountain town",
    tag: "HIMACHAL FAVOURITE",
  },
  {
    description: "10D/9N",
    title: "The Spiti Valley Loop",
    label: "₹48,799",
    image: "/assets/cloned/images/sptvalley.webp",
    alt: "High-altitude Himalayan lake surrounded by mountain peaks",
    tag: "HIGH-ALTITUDE ESCAPE",
  },
  {
    description: "7D/6N",
    title: "Spiti Valley Road Trip from Manali",
    label: "₹32,999",
    image: "/assets/cloned/images/sptroadtrip.webp",
    alt: "A rider travelling through a wide Himalayan valley",
    tag: "ROAD-TRIP PICK",
  },
  {
    description: "7D/6N",
    title: "Chamba & Kangra Odyssey",
    label: "₹ 24,999",
    image: "/assets/cloned/images/himachal3.webp",
    alt: "Mountain trail winding through the Himalayas",
    tag: "VALLEY & TRAIL",
  },
  {
    description: "3D/2N",
    title: "Churdhar Summit Trek",
    label: "₹ 4,999",
    image: "/assets/cloned/images/churdhar.webp",
    alt: "Forest trail leading toward the Churdhar summit",
    tag: "SUMMIT TREK",
  },
  {
    description: "4D/3N",
    title: "Buran Pass Trek",
    label: "₹ 7,999",
    image: "/assets/cloned/images/buran2.webp",
    alt: "High mountain scenery along the Buran Pass route",
    tag: "HIGH-ALTITUDE TREK",
  },
  {
    description: "4D/3N",
    title: "Beas Kund Trek",
    label: "₹ 6,999",
    image: "/assets/cloned/images/beas1.webp",
    alt: "Alpine landscape on the Beas Kund trail",
    tag: "ALPINE LAKE",
  },
  {
    description: "8D/7N",
    title: "Kinnaur Kailash Trek",
    label: "₹ 14,999",
    image: "/assets/cloned/images/Kailash-Trek.webp",
    alt: "The dramatic mountain landscape of Kinnaur Kailash",
    tag: "SACRED SUMMIT",
  },
];

export default function TravelDeals() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const scrollOffers = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    scroller.scrollBy({
      left: direction * Math.max(scroller.clientWidth * 0.7, 300),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const card = scroller.querySelector<HTMLElement>("[data-deal-card]");
      const step = card ? card.offsetWidth + 20 : scroller.clientWidth;
      const atEnd =
        scroller.scrollLeft + scroller.clientWidth >=
        scroller.scrollWidth - step / 2;

      scroller.scrollTo({
        left: atEnd ? 0 : scroller.scrollLeft + step,
        behavior: "smooth",
      });
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="bg-[#f5f7f5] py-9 sm:py-11"
      aria-labelledby="travel-deals-title"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-5">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#BD8732]/15 px-3 py-1 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#164033]">
              <span aria-hidden="true" className="text-[#BD8732]">
                ✦
              </span>
              Himachal travel offers
            </p>
            <h2
              className="mt-3 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-4xl"
              id="travel-deals-title"
            >
              Offers to inspire your next{" "}
              <span className="text-[#BD8732]">mountain escape.</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#58675f]">
              Discover handpicked journeys across Himachal, with current
              package prices and local trip support.
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <span className="mr-1 inline-flex items-center gap-2 text-xs text-[#58675f]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#BD8732]"
              />
              Auto-scrolling
            </span>
            <button
              aria-label="Scroll offers left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#164033]/25 bg-white text-[#164033] transition hover:border-[#BD8732] hover:bg-[#164033] hover:text-white"
              onClick={() => scrollOffers(-1)}
              type="button"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </button>
            <button
              aria-label="Scroll offers right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#164033]/25 bg-white text-[#164033] transition hover:border-[#BD8732] hover:bg-[#164033] hover:text-white"
              onClick={() => scrollOffers(1)}
              type="button"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>

        <div
          aria-label="Featured Himachal travel offers"
          className="mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-visible pb-4 [scrollbar-width:none]"
          onFocusCapture={() => setIsPaused(true)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onBlurCapture={(event) => {
            if (
              !(event.relatedTarget instanceof Node) ||
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setIsPaused(false);
            }
          }}
          ref={scrollerRef}
          role="region"
        >
          {offers.map((offer) => {
            const message = encodeURIComponent(
              `Hi Maya Tour Travel and Trekking Agency, please share current availability and details for ${offer.title}.`,
            );

            return (
              <article
                className="group relative flex min-h-[15.25rem] w-[min(88vw,26.5rem)] shrink-0 snap-start overflow-hidden rounded-[22px] border border-white/10 bg-[#164033] shadow-[0_12px_28px_rgba(22,64,51,0.14)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(22,64,51,0.22)]"
                data-deal-card
                key={offer.title}
              >
                <div className="flex min-w-0 flex-1 flex-col justify-between p-5 text-white">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-[#BD8732] px-2.5 py-1 text-[0.5625rem] font-bold uppercase tracking-[0.08em] text-white shadow-sm">
                        {offer.tag}
                      </span>
                      <span className="text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-[#e2b96e]">
                        {offer.description}
                      </span>
                    </div>
                    <h3 className="mt-3 line-clamp-2 min-h-[2.5rem] font-body text-base font-semibold leading-5 text-white sm:text-[1.0625rem] sm:leading-[1.35rem]">
                      {offer.title}
                    </h3>
                  </div>

                  <div className="mt-4 border-t border-white/12 pt-3">
                    <p className="text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-white/65">
                      {offer.pricingLabel ?? "Starting from"}
                    </p>
                    <p className="mt-0.5 font-body text-lg font-bold leading-6 tracking-tight text-white tabular-nums">
                      {offer.label}
                      {offer.priceSuffix !== "" && (
                        <span className="ml-1 text-[0.625rem] font-medium text-white/75">
                          {offer.priceSuffix ?? "/ person"}
                        </span>
                      )}
                    </p>
                    <a
                      aria-label={`${offer.actionLabel ?? "Enquire"} about ${offer.title}`}
                      className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#d2b15f] px-4 py-2 text-[0.625rem] font-bold uppercase tracking-[0.08em] text-[#10241f] shadow-sm transition hover:bg-[#e7c778]"
                      href={offer.href ?? `https://wa.me/919805607017?text=${message}`}
                      rel={offer.href ? undefined : "noopener noreferrer"}
                      target={offer.href ? undefined : "_blank"}
                    >
                      {offer.actionLabel ?? "Enquire"}
                      <svg aria-hidden="true" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24">
                        <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </svg>
                    </a>
                  </div>
                </div>

                <div className="relative w-[38%] shrink-0 overflow-hidden sm:w-[40%]">
                  <img
                    alt={offer.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    src={offer.image}
                  />
                  <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#164033]/55 via-[#164033]/20 to-transparent" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
