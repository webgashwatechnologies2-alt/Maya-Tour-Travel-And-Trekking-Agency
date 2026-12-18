"use client";

import { useEffect, useState } from "react";

const CREDENTIALS = [
  {
    label: "Core Training",
    value: "WFA+ · CPR · AED · Epinephrine",
  },
  {
    label: "Medical Standards",
    value: "WMS, American Red Cross & WMEC",
  },
  {
    label: "Issuing Institutes",
    value: "HAI × U.S. School of Survival",
  },
  {
    label: "Validity & Registry",
    value: "Dec 2026 – Dec 2028 · HAI-USSOS/WFA+/1226/02",
  },
];

/** Wilderness First Aid+ certification & mountain safety section. */
export default function WfaCertificationSection() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen]);

  return (
    <section
      aria-labelledby="wfa-cert-heading"
      className="border-t border-solid border-t-border block bg-surface-3 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial copy & verified credentials */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-7 bg-[#BD8732]" aria-hidden="true" />
              <span className="text-[0.625rem] font-bold uppercase tracking-[0.18em] text-[#BD8732] sm:text-xs">
                Certified Mountain Safety
              </span>
            </div>

            <h2
              id="wfa-cert-heading"
              data-component="heading"
              className="mt-3.5 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-[2.25rem]"
            >
              Wilderness First Aid+ Certified Expeditions
            </h2>

            <p className="mt-4 max-w-[60ch] text-sm leading-7 text-muted-foreground sm:text-base sm:leading-7">
              High-altitude Himalayan travel demands real emergency readiness,
              not guesswork. Lead expedition planner{" "}
              <strong className="font-semibold text-[#164033]">
                Rohit Kant
              </strong>{" "}
              holds an official{" "}
              <strong className="font-semibold text-[#164033]">
                Wilderness First Aid+ (WFA+)
              </strong>{" "}
              certification covering wilderness trauma care, CPR, AED, and
              epinephrine administration under international backcountry
              protocols.
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CREDENTIALS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#e3ebe6] bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(16,45,34,0.03)]"
                >
                  <dt className="text-[0.625rem] font-bold uppercase tracking-[0.14em] text-[#BD8732]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-xs font-semibold leading-5 text-[#164033] sm:text-[0.8125rem]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="/treks"
                data-component="link"
                className="inline-flex items-center gap-2 rounded-full bg-[#164033] px-6 py-3 text-[0.6875rem] font-bold uppercase tracking-[1.1px] text-white transition-colors hover:bg-[#102f27] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#164033]"
              >
                Explore Guided Treks
              </a>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#164033]/25 bg-white px-5 py-3 text-[0.6875rem] font-bold uppercase tracking-[1.05px] text-[#164033] transition-colors hover:border-[#BD8732] hover:text-[#BD8732] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD8732]"
              >
                Inspect Certificate
              </button>
            </div>
          </div>

          {/* Archival framed certificate */}
          <div className="lg:col-span-7">
            <figure className="overflow-hidden rounded-[24px] border border-[#e3ebe6] bg-white p-3 shadow-[0_24px_70px_rgba(16,45,34,0.09)] sm:p-5">
              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                aria-label="Enlarge Wilderness First Aid+ Certificate of Emergency Readiness"
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#e9ece8] bg-[#faf8f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BD8732]"
              >
                <img
                  src="/assets/cloned/images/WFA-certified.webp"
                  alt="Certificate of Emergency Readiness issued to Rohit Kant for completing the Wilderness First Aid+ Training Programme by Himalayan Adventure Institute and U.S. School of Survival"
                  width={3725}
                  height={2393}
                  loading="lazy"
                  data-component="image"
                  className="block aspect-[3725/2393] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </button>

              <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
                <span>
                  Certificate of Emergency Readiness · Issued 6th December 2026
                  at Mussoorie, India
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#164033]/8 px-3 py-1 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#164033]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#BD8732]"
                    aria-hidden="true"
                  />
                  Valid Until Dec 2028
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Accessible click-to-zoom lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Wilderness First Aid+ Certificate preview"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-white p-2 shadow-2xl sm:p-3"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#164033] text-sm font-bold text-white shadow-md transition-colors hover:bg-[#BD8732] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              ✕
            </button>
            <img
              src="/assets/cloned/images/WFA-certified.webp"
              alt="Certificate of Emergency Readiness issued to Rohit Kant for completing the Wilderness First Aid+ Training Programme"
              width={3725}
              height={2393}
              className="max-h-[84vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
