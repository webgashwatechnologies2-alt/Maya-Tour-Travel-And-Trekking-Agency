
"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import ScrollHeader from "./scroll-header";
import MediaLink from "./media-link";
import TextLink from "./text-link";
import Icon from "../svgs/svg-icon";
import Icon2 from "../svgs/svg-icon2";
import Icon3 from "../svgs/svg-icon3";
import { MediaLink_styles } from "../_styles";

const MediaLink_data = [
  {
    kind: "link",
    href: "/treks",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </>
    ),
    label: "Small Group Sizes",
    label2: "Maximum 12 trekkers per batch for an intimate experience",
  },
  {
    kind: "link",
    href: "/about",
    kind2: "icon",
    icon: (
      <>
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
        <circle cx="12" cy="12" r="10" />
      </>
    ),
    label: "100% Local Himalayan Guides",
    label2: "Authentic stories and unmatched safety on every trail",
  },
  {
    kind: "link",
    href: "/contact",
    kind2: "icon",
    icon: (
      <>
        <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
        <path d="M15 5.764v15" />
        <path d="M9 3.236v15" />
      </>
    ),
    label: "Tailor-Made Expeditions",
    label2: "Custom itineraries designed specifically for your group",
  },
  {
    href: "/about",
    icon: (
      <>
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </>
    ),
    label: "Sustainable Trekking",
    label2: "Leave No Trace certified operations across all our camps",
  },
  {
    href: "/treks",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </>
    ),
    label: "Small Group Sizes",
    label2: "Maximum 12 trekkers per batch for an intimate experience",
  },
];

const NavLink_data = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/treks", label: "Treks" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Bookings" },
  { href: "/contact", label: "Contact" },
];
type Badge = "popular" | "trending" | "season" | "new";
const TREK_REGIONS: {
  region: string;
  treks: { name: string; slug: string; href?: string; badge?: Badge }[];
}[] = [
    {
      region: "Shimla",
      treks: [
        { name: "Churdhar Trek", slug: "churdhar-trek" },
        { name: "Buran Pass Trek", slug: "buran-pass-trek", badge: "season" },
        { name: "Rupin Pass Trek", slug: "rupin-pass-trek" },
      ],
    },
    {
      region: "Kinnaur",
      treks: [
        { name: "Yulla Kanda Trek", slug: "yulla-kanda-trek" },
        { name: "Kinnaur Kailash Trek", slug: "kinnaur-kailash-trek" },
        { name: "Bhabha Pin Pass Trek", slug: "bhabha-pin-pass-trek" },
      ],
    },
    {
      region: "Spiti",
      treks: [
        { name: "Parang La Trek", slug: "parang-la-trek", badge: "season" },
        { name: "Snow Leopard Snow Expedition", slug: "snow-leopard-snow-expedition", badge: "new" },
        { name: "4×4 Spiti Expedition", slug: "4x4-spiti-expedition" },
        { name: "Winter ❄️ Spiti-Kinnaur 4×4 Expedition", slug: "winter-spiti-kinnaur-4x4-expedition", badge: "new" },
        { name: "Winter Spiti 2026–27", slug: "winter-spiti", href: "/winter-spiti", badge: "season" },
      ],
    },
    {
      region: "Kullu Manali",
      treks: [
        { name: "Beas Kund Trek", slug: "beas-kund-trek", badge: "popular" },
        { name: "Bhrigu Lake Trek", slug: "bhrigu-lake-trek", badge: "popular" },
        {
          name: "Hampta Pass with Chandratal Lake",
          slug: "hampta-pass-with-chandratal-lake",
          badge: "new",
        },
        { name: "Lambri Pass Trek", slug: "lambri-pass-trek" },
        {
          name: "Bijli Mahadev to Malana (Chanderkhani Pass Trek)",
          slug: "bijli-mahadev-to-malana-chanderkhani-pass-trek",
        },
        { name: "Pin Parvati Pass Trek", slug: "pin-parvati-pass-trek", badge: "trending" },
        { name: "Shreekhand Mahadev Kailash", slug: "shreekhand-mahadev-kailash" },
        { name: "Dev Ropa Trek", slug: "dev-ropa-trek" },
        { name: "Great Himalayan National Park", slug: "great-himalayan-national-park", badge: "new" },
      ],
    },
    {
      region: "Chamba",
      treks: [{ name: "Manimahesh Trek", slug: "manimahesh-trek" }],
    },
    {
      region: "Dharamshala / Dhauladhar",
      treks: [
        { name: "Triund Trek", slug: "triund-trek", badge: "popular" },
        { name: "Kareri Lake Trek", slug: "kareri-lake-trek" },
        { name: "Indrahar Pass Trek", slug: "indrahar-pass-trek" },
        {
          name: "Seven Lakes with Indrahar Pass",
          slug: "seven-lakes-with-indrahar-pass",
        },
        { name: "Jalsu Pass Trek", slug: "jalsu-pass-trek" },
      ],
    },
    {
      region: "Lahul",
      treks: [
        { name: "Kang La Pass Trek", slug: "kang-la-pass-trek", badge: "season" },
        { name: "Ghepan Lake Trek", slug: "ghepan-lake-trek" },
      ],
    },
    {
      region: "Winter Treks",
      treks: [
        {
          name: "Triund Snowline LacaGot Winter Trek (Lahesh Cave)",
          slug: "triund-snowline-lacagot-winter-trek-lahesh-cave",
          badge: "season",
        },
        {
          name: "Lambri Pass Winter Trek",
          slug: "lambri-pass-winter-trek",
          badge: "season",
        },
      ],
    },
  ];

const BADGE_STYLES: Record<Badge, string> = {
  popular: "bg-[#fde6c8] text-[#7a4510]",
  trending: "bg-[#fbcfc9] text-[#8a2619]",
  season: "bg-[#c8f0d5] text-[#16613a]",
  new: "bg-[#d4e4fb] text-[#1d4a8a]",
};

const TREK_COLUMNS: string[][] = [
  ["Shimla", "Kinnaur", "Spiti"],
  ["Kullu Manali", "Chamba"],
  ["Dharamshala / Dhauladhar", "Lahul", "Winter Treks"],
];
const TREK_COLUMNS_COMPACT: string[][] = [
  ["Shimla", "Kinnaur"],
  ["Spiti"],
  ["Kullu Manali"],
  ["Chamba", "Dharamshala / Dhauladhar", "Lahul", "Winter Treks"],
];

const TOTAL_TREKS = TREK_REGIONS.reduce(
  (n, g) => n + g.treks.length,
  0
);
function TreksDropdown({
  href,
  label,
  isScrolled,
  isForceWhite,
}: {
  href: string;
  label: string;
  isScrolled: boolean;
  isForceWhite?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const openDropdown = () => {
    cancelClose();
    setOpen(true);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      closeTimer.current = null;
    }, 180);
  };
  const closeDropdown = () => {
    cancelClose();
    setOpen(false);
  };
  const renderRegionColumn = (regions: string[], key: string) => (
    <div key={key} className="space-y-6">
      {regions.map((name) => {
        const group = TREK_REGIONS.find((item) => item.region === name);
        if (!group) return null;

        return (
          <div key={group.region}>
            <p className="flex min-h-8 items-center border-l-[3px] border-[#c9a84c] pl-2.5 text-xs font-bold uppercase leading-4 tracking-wide text-[#0f2a20]">
              {group.region}
            </p>
            <ul className="mt-3">
              {group.treks.map((trek) => (
                <li key={trek.slug}>
                  <a
                    href={trek.href ?? `/treks/${trek.slug}`}
                    onClick={() => setOpen(false)}
                    className="-mx-2 grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-2 rounded-md px-2 py-1.5 text-[13px] font-normal leading-[18px] text-[#4a5750] transition hover:bg-[#f4f1e6] hover:text-[#0f2a20] focus:outline-none focus-visible:bg-[#f4f1e6]"
                  >
                    <span className="min-w-0">{trek.name}</span>
                    {trek.badge && (
                      <span
                        className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase leading-3 tracking-wide ${BADGE_STYLES[trek.badge]}`}
                      >
                        {trek.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );

  useEffect(() => () => cancelClose(), []);

  return (
    <div
      className="relative"
      onMouseEnter={openDropdown}
      onMouseLeave={scheduleClose}
      onFocus={openDropdown}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          closeDropdown();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") closeDropdown();
      }}
    >
      <a
        href={href}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex min-w-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold uppercase leading-5 tracking-[0.12em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] ${open
          ? "text-[#e0c277]"
          : isScrolled || isForceWhite
            ? "text-[#111111] hover:text-[#c9a84c]"
            : "text-white hover:text-[#e0c277]"
          }`}
      >
        {label}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
      <div
        onMouseEnter={openDropdown}
        onMouseLeave={scheduleClose}
        className={`fixed left-1/2 top-[6.4375rem] z-50 max-h-[calc(100dvh-8rem)] w-[min(1280px,96vw)] -translate-x-1/2 overflow-y-auto overscroll-contain pt-3 transition duration-200 2xl:top-[107.5px] ${open
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-1 opacity-0"
          }`}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[6px] h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-[#e3e7e2] bg-white"
        />
        <div className="relative grid overflow-hidden rounded-2xl border border-[#e3e7e2] bg-white shadow-[0_24px_60px_rgba(10,30,22,0.28)] min-[1024px]:grid-cols-[180px_1fr] 2xl:grid-cols-[230px_1fr]">
          <div className="hidden flex-col justify-between bg-[#0b2e22] p-5 text-white min-[1024px]:flex 2xl:p-7">
            <div>
              <p className="text-xs font-medium text-[#d4b45a]">
                Himalayan treks
              </p>
              <h3 className="mt-2 text-xl font-semibold leading-snug">
                Explore our treks
              </h3>
              <p className="mt-3 text-[13px] font-normal leading-6 text-white/70">
                Himachal Pradesh treks, from easy weekend trails to high
                passes.
              </p>
            </div>
            <div className="mt-8">
              <div className="flex items-baseline gap-2 border-t border-white/15 pt-5">
                <span className="text-3xl font-semibold text-[#e0c277]">
                  {TOTAL_TREKS}
                </span>
                <span className="text-xs text-white/70">
                  treks across {TREK_REGIONS.length} regions
                </span>
              </div>
              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-[#c9a84c] px-5 py-2.5 text-center text-xs font-bold text-[#10241f] transition hover:bg-[#d8bb6a]"
                >
                  View all treks
                </a>
                <a
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-white/35 px-5 py-2.5 text-center text-xs font-semibold text-white transition hover:border-[#e0c277] hover:text-[#e0c277]"
                >
                  Plan a custom trek
                </a>
              </div>
            </div>
          </div>
          <div className="grid items-start gap-x-4 gap-y-5 p-4 min-[768px]:grid-cols-2 min-[1024px]:p-5 2xl:hidden">
            {TREK_COLUMNS_COMPACT.map((regions, index) =>
              renderRegionColumn(regions, `compact-${index}`)
            )}
            <div className="col-span-full flex flex-wrap gap-2 border-t border-[#e3e7e2] pt-4">
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-full bg-[#c9a84c] px-4 py-2 text-center text-xs font-bold text-[#10241f] transition hover:bg-[#d8bb6a]"
              >
                View all treks
              </a>
              <a
                href="/contact"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#c9a84c] px-4 py-2 text-center text-xs font-semibold text-[#173329] transition hover:bg-[#faf8f1]"
              >
                Plan a custom trek
              </a>
            </div>
          </div>
          <div className="hidden items-start gap-x-4 gap-y-5 p-5 2xl:grid 2xl:grid-cols-3">
            {TREK_COLUMNS.map((regions, colIndex) => (
              renderRegionColumn(regions, `wide-${colIndex}`)
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
function BookingsDropdown({
  href,
  label,
  isScrolled,
  isForceWhite,
}: {
  href: string;
  label: string;
  isScrolled: boolean;
  isForceWhite?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const bookingItems = [
    {
      title: "Taxi Booking",
      description: "Comfortable rides across Himachal Pradesh",
      href: "/taxi-booking",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M5 17h14l1-6-2-5H6l-2 5 1 6Z" />
          <path d="M4 11h16M7 17v2m10-2v2M7 14h.01M17 14h.01" />
        </svg>
      ),
    },
    {
      title: "Hotel Booking",
      description: "Find your perfect Himalayan stay",
      href: "/hotel-booking",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6"
        >
          <path d="M3 21V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v16" />
          <path d="M3 11h18M7 11V8h4v3m2 0V8h4v3M2 21h20" />
          <path d="M7 21v-4h10v4" />
        </svg>
      ),
    },
  ];

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a
        href={href}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex min-w-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold uppercase leading-5 tracking-[0.12em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] ${open
          ? "text-[#e0c277]"
          : isScrolled || isForceWhite
            ? "text-[#111111] hover:text-[#c9a84c]"
            : "text-white hover:text-[#e0c277]"
          }`}
      >
        {label}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>
      <div
        className={`absolute left-1/2 top-full z-50 max-h-[calc(100dvh-8rem)] w-[340px] max-w-[90vw] -translate-x-1/2 overflow-y-auto overscroll-contain pt-3 transition duration-200 ${open
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-1 opacity-0"
          }`}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[6px] h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-[#e3e7e2] bg-white"
        />
        <div className="relative overflow-hidden rounded-2xl border border-[#e3e7e2] bg-white p-5 shadow-[0_24px_60px_rgba(10,30,22,0.28)]">
          <div className="mb-4 border-b border-[#e9e9e3] pb-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#b18e3c]">
              Travel Services
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-[#10241f]">
              Make Your Journey Easy
            </h3>
            <p className="mt-1 text-xs leading-5 text-[#788078]">
              Everything you need for a comfortable Himalayan trip.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            {bookingItems.map((item) => (
              <a
                key={item.title}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-center gap-4 rounded-xl border border-transparent p-3 transition-all duration-200 hover:border-[#e9dfc3] hover:bg-[#faf8f1]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f4f1e6] text-[#9d7d32] transition-colors group-hover:bg-[#c9a84c] group-hover:text-white">
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-[#173329] transition-colors group-hover:text-[#a48235]">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-[11px] leading-4 text-[#788078]">
                    {item.description}
                  </span>
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 shrink-0 text-[#b8b8ac] transition-all group-hover:translate-x-1 group-hover:text-[#a48235]"
                >
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialProfileIcons({ isLight = false }: { isLight?: boolean }) {
  const iconClassName = `flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${isLight
    ? "border-[#173f32]/20 text-[#173f32]"
    : "border-white/30 text-white"
    }`;
  return (
    <div
      role="group"
      aria-label="Follow Maya Tours on Facebook and Instagram"
      className="flex items-center gap-2"
    >
      <a
        href="https://www.facebook.com/profile.php?id=61597367862343"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClassName}
        title="Maya Tours Facebook profile"
        aria-label="Facebook"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.4v3h2.7v8z" />
        </svg>
      </a>
      <a
        href="https://www.instagram.com/mayatourtravelandtrekking"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClassName}
        title="Maya Tours Instagram profile"
        aria-label="Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}
export default function SiteHeader({
  backgroundColor = "transparent",
}: {
  backgroundColor?: string;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isPayNowPage = pathname === "/paynow";
  const isWinterSpitiPage = pathname === "/winter-spiti";
  const isForceWhite =
    pathname.startsWith("/treks/") || isPayNowPage || isWinterSpitiPage;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);
  return (
    <>
      <ScrollHeader />
      <header
        className="block fixed inset-x-0 z-100 min-w-0 h-[6.4375rem] max-md:h-24 md:max-lg:h-28 2xl:h-[107.5px]"
        data-scroll-header="true"
      >
        <div
          className="h-10 min-h-10 flex relative items-center overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--color-006) 0%, var(--clr-0) 50%, var(--color-006) 100%)",
          }}
        >
          <div
            className="block absolute top-0 z-10 min-w-0 pointer-events-none h-full w-14 max-lg:w-16 2xl:w-[3.75rem]"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--color-006), var(--clr-1))",
            }}
          />
          <div
            className="block absolute top-0 right-0 z-10 min-w-0 pointer-events-none h-full w-14 max-lg:w-16 2xl:w-[3.75rem]"
            style={{
              backgroundImage:
                "linear-gradient(to left, var(--color-006), var(--clr-1))",
            }}
          />
          <div
            className="h-4.5 flex min-w-0 items-center whitespace-nowrap text-nowrap [animation-name:announcement-ticker] [animation-duration:40s] [animation-timing-function:linear] [animation-iteration-count:infinite]"
            data-ditto-id="motion-div"
          >
            {MediaLink_data.map((d, i) => (
              <MediaLink
                key={i}
                d={d}
                styles={MediaLink_styles[i]}
              />
            ))}
          </div>
        </div>
        <nav
          className={`flex py-[0.4375rem] px-7 justify-between items-center gap-3.5 w-full max-lg:py-2 max-md:px-5 max-lg:gap-4 md:max-lg:px-8 2xl:py-[7.5px] 2xl:px-7.5 2xl:gap-[0.9375rem] transition-all duration-300 ${isScrolled || isForceWhite
            ? `bg-white ${isPayNowPage ? "shadow-[0_3px_14px_rgba(18,53,43,0.12)]" : "shadow-md"}`
            : "bg-transparent"
            }`}
          data-component="nav"
          data-scroll-nav="true"
          data-scrolled={isScrolled}
        >
          <a
            className="group flex min-w-0 items-center shrink-0 cursor-pointer gap-2.5 sm:gap-3"
            href="/"
            aria-label="Maya Tour Travel and Trekking Agency — Home"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            <img
              className={`h-11 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-12 lg:h-[58px] ${
                isScrolled || isForceWhite
                  ? "drop-shadow-[0_1px_3px_rgba(26,73,58,0.18)]"
                  : "drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
              }`}
              alt="Maya Tour Travel and Trekking Agency Logo"
              height="120"
              src="/assets/cloned/images/mayatourslogo.png"
              width="120"
            />
            <span
              aria-hidden="true"
              className={`hidden h-8 w-px shrink-0 transition-colors duration-300 sm:block ${
                isScrolled || isForceWhite
                  ? "bg-[#BD8732]/50"
                  : "bg-[#e7c576]/60"
              }`}
            />
            <span className="flex min-w-0 flex-col justify-center leading-none">
              <span
                className={`whitespace-nowrap text-[15px] font-bold uppercase tracking-[0.1em] transition-colors duration-300 sm:text-[18px] lg:text-[19px] ${
                  isScrolled || isForceWhite
                    ? "text-[#1A493A]"
                    : "text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]"
                }`}
              >
                Maya{" "}
                <span
                  className={
                    isScrolled || isForceWhite
                      ? "text-[#BD8732]"
                      : "text-[#f0ca78]"
                  }
                >
                  Tours
                </span>
              </span>
              <span
                className={`mt-1 whitespace-nowrap text-[7.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:text-[8.5px] sm:tracking-[0.19em] ${
                  isScrolled || isForceWhite
                    ? "text-[#58675f]"
                    : "text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                }`}
              >
                Tour, Travel &amp; Trekking
              </span>
            </span>
          </a>
          <img
            src="/assets/cloned/images/himachal-tourism-logo.webp"
            alt="Himachal Tourism"
            width="447"
            height="447"
            className="hidden h-10 w-10 shrink-0 object-contain max-lg:block max-sm:h-8 max-sm:w-8"
          />
          <div
            className={`flex min-w-0 items-center gap-[3.5px] max-lg:hidden 2xl:gap-1 ${isScrolled || isForceWhite
              ? "[&>a]:!text-[#111111] [&>a:hover]:!text-[#c9a84c] [&>div>a]:!text-[#111111] [&>div>a:hover]:!text-[#c9a84c]"
              : ""
              }`}
          >
            {NavLink_data.map((d, i) =>
              d.label === "Treks" ? (
                <TreksDropdown
                  key={i}
                  href={d.href}
                  label={d.label}
                  isScrolled={isScrolled}
                  isForceWhite={isForceWhite}
                />
              ) : d.label === "Bookings" ? (
                <BookingsDropdown
                  key={i}
                  href={d.href}
                  label={d.label}
                  isScrolled={isScrolled}
                  isForceWhite={isForceWhite}
                />
              ) : (
                <TextLink key={i} d={d} />
              )
            )}
          </div>
          <div className="flex min-w-0 items-center shrink-0 gap-[0.4375rem] max-lg:hidden 2xl:gap-[7.5px]">
            <img
              src="/assets/cloned/images/himachal-tourism-logo.webp"
              alt="Himachal Tourism"
              className="h-12 w-auto object-contain"
              style={{ borderRadius: "4px" }}
            />
            <SocialProfileIcons isLight={isScrolled || isForceWhite} />
            <a
              className={`border border-solid flex min-w-0 py-[0.4375rem] px-3.5 rounded-full items-center gap-[5.3px] text-[0.5625rem] font-bold leading-[0.875rem] tracking-[1.37px] uppercase cursor-pointer transition-all duration-300 2xl:py-[7.5px] 2xl:px-[0.9375rem] 2xl:gap-[0.35rem] 2xl:text-[0.625rem] 2xl:leading-[0.9375rem] 2xl:tracking-[1.46px] bg-[#25D366] border-[#25D366] text-white hover:bg-[#128C7E] hover:border-[#128C7E]`}
              href="https://wa.me/919805607017?text=Hi%20Maya%20Tour%20Travel%2C%20I%20want%20to%20plan%20a%20Himachal%20trip."
            >
              <Icon />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("maya:open-trip-enquiry"))}
              aria-haspopup="dialog"
              className="flex min-w-0 items-center gap-[5.3px] rounded-full bg-[#c9a84c] px-[17.5px] py-[0.4375rem] text-[0.5625rem] font-bold uppercase leading-[0.875rem] tracking-[1.37px] text-[white] shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] transition-all duration-300 hover:bg-[#ddc16f] 2xl:gap-[0.35rem] 2xl:px-[1.175rem] 2xl:py-[7.5px] 2xl:text-[0.625rem] 2xl:leading-[0.9375rem] 2xl:tracking-[1.46px]"
            >
              Plan Trip
            </button>
            <a
              className="flex min-w-0 py-[0.4375rem] px-[17.5px] rounded-full items-center gap-[5.3px] text-white text-[0.5625rem] font-bold leading-[0.875rem] tracking-[1.37px] uppercase bg-[#2563EB] shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] cursor-pointer 2xl:py-[7.5px] 2xl:px-[1.175rem] 2xl:gap-[0.35rem] 2xl:text-[0.625rem] 2xl:leading-[0.9375rem] 2xl:tracking-[1.46px] hover:bg-[#1D4ED8] transition-all duration-300"
              href="/paynow"
            >
              <Icon2 />
              Pay Now
            </a>
          </div>
          <button
            className="hidden min-w-0 items-center gap-[5.3px] rounded-full border border-[#173f32] bg-white px-[10.5px] py-[0.4375rem] text-center text-[0.5rem] font-bold uppercase leading-[0.8125rem] tracking-[0.42px] text-[#111111] shadow-sm transition-all duration-300 max-lg:flex max-lg:h-[2.0625rem] max-lg:gap-1.5 max-lg:px-3 max-lg:py-2 max-lg:text-[0.625rem] max-lg:leading-[0.875rem] max-lg:tracking-[0.48px]"
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            <Icon3 />
            {isMobileMenuOpen ? "Close" : "Menu"}
          </button>
        </nav>
        <div
          id="mobile-navigation"
          hidden={!isMobileMenuOpen}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain border-t border-[#e5e7eb] bg-white px-5 py-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NavLink_data.filter((item) => item.label !== "Bookings").map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-[#173f32] hover:bg-[#f4f1e6]"
              >
                {item.label}
              </a>
            ))}
            <p className="px-4 pb-1 pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a88639]">
              Bookings
            </p>
            <a
              href="/taxi-booking"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-semibold text-[#173f32] hover:bg-[#f4f1e6]"
            >
              Taxi Booking
            </a>
            <a
              href="/hotel-booking"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-semibold text-[#173f32] hover:bg-[#f4f1e6]"
            >
              Hotel Booking
            </a>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.dispatchEvent(new Event("maya:open-trip-enquiry"));
              }}
              aria-haspopup="dialog"
              className="mt-2 rounded-full bg-[#c9a84c] px-5 py-3 text-center text-sm font-bold text-[#10241f]"
            >
              Plan Trip
            </button>
            <a
              href="/paynow"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-full bg-[#2563eb] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
            >
              Pay Now
            </a>
            <a
              href="https://wa.me/919805607017?text=Hi%20Maya%20Tour%20Travel%2C%20I%20want%20to%20plan%20a%20Himachal%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#173f32]/25 px-5 py-3 text-center text-sm font-semibold text-[#173f32]"
            >
              WhatsApp
            </a>
            <div className="mt-3 flex items-center justify-between border-t border-[#e5e7eb] px-4 pt-4">
              <span className="text-xs font-medium text-[#68766e]">Social profiles</span>
              <SocialProfileIcons isLight />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
