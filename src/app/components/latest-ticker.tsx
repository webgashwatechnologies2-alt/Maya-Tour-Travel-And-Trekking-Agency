import Link from "next/link";

const TICKER_ITEMS = [
  {
    label: "Winter Spiti 2026–27 bookings now open",
    href: "/winter-spiti",
  },
  {
    label: "Triund Snowline LacaGot Winter Trek (Lahesh Cave) — ₹12,999",
    href: "/treks/triund-snowline-lacagot-winter-trek-lahesh-cave",
    highlight: true,
  },
  {
    label: "lambhri Pass Winter Trek — ₹17,777",
    href: "/treks/lambhri-pass-winter-trek",
  },
  {
    label: "Churdhar, Triund & Bhrigu Lake guided treks from Shimla",
    href: "/treks",
  },
  {
    label: "Private Himachal taxi transfers & hotel stays available",
    href: "/taxi-booking",
  },
  {
    label: "Custom honeymoon, family & college group itineraries",
    href: "/contact",
  },
];

function TickerList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
    >
      {TICKER_ITEMS.map((item) => (
        <li
          key={`${hidden ? "dup-" : ""}${item.href}`}
          className="flex shrink-0 items-center gap-2.5 sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rotate-45 bg-[#e0ae2b]"
          />
          <Link
            href={item.href}
            tabIndex={hidden ? -1 : undefined}
            className={
              item.highlight
                ? "whitespace-nowrap text-xs font-semibold text-[#164033] underline decoration-[#C9A84C] decoration-[1.5px] underline-offset-4 transition-colors hover:text-[#C9A84C] sm:text-[13px]"
                : "whitespace-nowrap text-xs font-medium text-[#17231f] transition-colors hover:text-[#164033] hover:underline hover:underline-offset-4 sm:text-[13px]"
            }
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function LatestTicker() {
  return (
    <section
      aria-label="Latest trek and tour updates"
      className="relative z-20 w-full bg-white"
    >
      {/* Thin three-segment top accent bar */}
      <div aria-hidden="true" className="grid h-[4px] w-full grid-cols-3">
        <span className="bg-[#1A493A]" />
        <span className="bg-[#e0ae2b]" />
        <span className="bg-[#156b3e]" />
      </div>

      {/* Main ticker bar */}
      <div className="border-b border-[#e4e7e2] bg-white shadow-[0_2px_10px_rgba(16,36,31,0.04)]">
        <div className="mx-auto flex h-12 max-w-[1600px] items-stretch overflow-hidden pl-0 pr-4 sm:px-6 lg:px-8">
          {/* Slanted LATEST badge */}
          <div className="relative z-10 flex shrink-0 items-center">
            <div
              className="flex h-full items-center gap-2 bg-[#1A493A] pl-4 pr-7 text-white sm:pl-5 sm:pr-8"
              style={{
                clipPath: "polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
              }}
            >
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m3 11 18-5v12L3 13v-2Z" />
                <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
              </svg>
              <span className="text-[11px] font-bold uppercase tracking-[0.09em]">
                Latest
              </span>
            </div>
          </div>

          {/* Scrolling marquee viewport */}
          <div className="maya-ticker-viewport relative flex min-w-0 flex-1 items-center overflow-hidden pl-4">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-white to-transparent"
            />
            <div className="maya-ticker-track flex w-max items-center">
              <TickerList />
              <TickerList hidden />
            </div>
          </div>

          {/* Pinned right action link */}
          <div className="relative z-10 flex shrink-0 items-center bg-white pl-4 sm:pl-5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-8 w-8 bg-gradient-to-l from-white to-transparent"
            />
            <Link
              href="/treks"
              className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-[#164033] transition-colors hover:text-[#C9A84C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A84C] sm:text-[13px]"
            >
              All treks
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
