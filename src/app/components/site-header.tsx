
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


const CERTIFICATES = {
  hai: {
    title: "HAI-USSOS / WFA+ Certificate",
    images: [
      "/assets/cloned/images/WFA-certified.webp",
    ],
  },
  udyam: {
    title: "Udyam Registration Certificate",
    images: [
      "/assets/cloned/images/Udyam-Registration-Certificate.jpg",
      "/assets/cloned/images/Udyam Registration Certificateneww.jpg",
    ],
  },
};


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

type Trek = {
  name: string;
  slug: string;
  href?: string;
  badge?: Badge;
  image?: string;
};

const TREK_REGIONS: {
  region: string;
  treks: Trek[];
}[] = [
  {
    region: "Shimla",
    treks: [
      {
        name: "Churdhar Trek",
        slug: "churdhar-trek",
        image: "/assets/cloned/images/churdhar.webp",
      },
      {
        name: "Buran Pass Trek",
        slug: "buran-pass-trek",
        badge: "season",
        image: "/assets/cloned/images/buran4.webp",
      },
      {
        name: "Rupin Pass Trek",
        slug: "rupin-pass-trek",
        image: "/assets/cloned/images/Rupin1.webp",
      },
    ],
  },

  {
    region: "Kinnaur",
    treks: [
      {
        name: "Yulla Kanda Trek",
        slug: "yulla-kanda-trek",
        image: "/assets/cloned/images/yulla4.webp",
      },
      {
        name: "Kinnaur Kailash Trek",
        slug: "kinnaur-kailash-trek",
        image: "/assets/cloned/images/Kailash-Trek.webp",
      },
      {
        name: "Bhabha Pin Pass Trek",
        slug: "bhabha-pin-pass-trek",
        image: "/assets/cloned/images/bhabha4.webp",
      },
    ],
  },

  {
    region: "Spiti",
    treks: [
      {
        name: "Parang La Trek",
        slug: "parang-la-trek",
        badge: "season",
        image: "/assets/cloned/images/Parang1.webp",
      },
      {
        name: "Snow Leopard Snow Expedition",
        slug: "snow-leopard-snow-expedition",
        badge: "new",
        image: "/assets/cloned/images/snowlap1.webp",
      },
      {
        name: "4×4 Spiti Expedition",
        slug: "4x4-spiti-expedition",
        image: "/assets/cloned/images/Expedition3.webp",
      },
      {
        name: "Winter ❄️ Spiti-Kinnaur 4×4 Expedition",
        slug: "winter-spiti-kinnaur-4x4-expedition",
        badge: "new",
        image: "/assets/cloned/images/Kinnaurexp3.webp",
      },
      {
        name: "Winter Spiti 2026–27",
        slug: "winter-spiti",
        href: "/winter-spiti",
        badge: "season",
        image: "/assets/cloned/images/winterspiti4.webp",
      },
    ],
  },

  {
    region: "Kullu Manali",
    treks: [
      {
        name: "Beas Kund Trek",
        slug: "beas-kund-trek",
        badge: "popular",
        image: "/assets/cloned/images/beas4.webp",
      },
      {
        name: "Bhrigu Lake Trek",
        slug: "bhrigu-lake-trek",
        badge: "popular",
        image: "/assets/cloned/images/Bhrigu2.webp",
      },
      {
        name: "Hampta Pass with Chandratal Lake",
        slug: "hampta-pass-with-chandratal-lake",
        badge: "new",
        image: "/assets/cloned/images/hmta4.webp",
      },
      {
        name: "lambhri Pass Trek",
        slug: "lambhri-pass-trek",
        image: "/assets/cloned/images/lambri1.webp",
      },
      {
        name: "Bijli Mahadev to Malana (Chanderkhani Pass Trek)",
        slug: "bijli-mahadev-to-malana-chanderkhani-pass-trek",
        image: "/assets/cloned/images/Bijli1.webp",
      },
      {
        name: "Pin Parvati Pass Trek",
        slug: "pin-parvati-pass-trek",
        badge: "trending",
        image: "/assets/cloned/images/Pin-Parvati2.webp",
      },
      {
        name: "Shreekhand Mahadev Kailash",
        slug: "shreekhand-mahadev-kailash",
        image: "/assets/cloned/images/Shreekhand3.webp",
      },
      {
        name: "Dev Ropa Trek",
        slug: "dev-ropa-trek",
        image: "/assets/cloned/images/Dev-Ropa1.webp",
      },
      {
        name: "Great Himalayan National Park",
        slug: "great-himalayan-national-park",
        badge: "new",
        image: "/assets/cloned/images/greathimalaya1.webp",
      },
    ],
  },

  {
    region: "Chamba",
    treks: [
      {
        name: "Manimahesh Trek",
        slug: "manimahesh-trek",
        image: "/assets/cloned/images/manimahesh1.webp",
      },
    ],
  },

  {
    region: "Dharamshala / Dhauladhar",
    treks: [
      {
        name: "Triund Trek",
        slug: "triund-trek",
        badge: "popular",
        image: "/assets/cloned/images/triund-trek-backpacking.webp",
      },
      {
        name: "Kareri Lake Trek",
        slug: "kareri-lake-trek",
        image: "/assets/cloned/images/Kareri3.webp",
      },
      {
        name: "Indrahar Pass Trek",
        slug: "indrahar-pass-trek",
        image: "/assets/cloned/images/Indrahar-Trekking.webp",
      },
      {
        name: "Seven Lakes with Indrahar Pass",
        slug: "seven-lakes-with-indrahar-pass",
        image: "/assets/cloned/images/seven1.webp",
      },
      {
        name: "Jalsu Pass Trek",
        slug: "jalsu-pass-trek",
        image: "/assets/cloned/images/Jalsu1.webp",
      },
    ],
  },

  {
    region: "Lahul",
    treks: [
      {
        name: "Kang La Pass Trek",
        slug: "kang-la-pass-trek",
        badge: "season",
        image: "/assets/cloned/images/Kang1.webp",
      },
      {
        name: "Ghepan Lake Trek",
        slug: "ghepan-lake-trek",
        image: "/assets/cloned/images/Ghepan1.webp",
      },
    ],
  },

  // {
  //   region: "Winter Treks",
  //   treks: [
  //     {
  //       name: "Triund Snowline LacaGot Winter Trek (Lahesh Cave)",
  //       slug: "triund-snowline-lacagot-winter-trek-lahesh-cave",
  //       badge: "season",
  //       image: "/assets/cloned/images/triundnew1.webp",
  //     },
  //     {
  //       name: "lambhri Pass Winter Trek",
  //       slug: "lambhri-pass-winter-trek",
  //       badge: "season",
  //       image: "/assets/cloned/images/lambrinew1.webp",
  //     },
  //   ],
  // },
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
  (total, group) => total + group.treks.length,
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
const firstTrek = TREK_REGIONS[0].treks[0];

const [open, setOpen] = useState(false);
const [hoveredTrek, setHoveredTrek] = useState<Trek>(firstTrek);
const [imageError, setImageError] = useState(false);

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

  // Dropdown open hone par first trek ki image show hogi
  if (!hoveredTrek) {
    setHoveredTrek(firstTrek);
  }
};

  const scheduleClose = () => {
    cancelClose();

    closeTimer.current = setTimeout(() => {
      setOpen(false);
      closeTimer.current = null;
    }, 180);
  };

const handleTrekHover = (trek: Trek) => {
  setHoveredTrek(trek);
  setImageError(false);
};

const previewImage = hoveredTrek.image?.trim() || "";

  const renderRegionColumn = (regions: string[], key: string) => (
    <div key={key} className="space-y-6">
      {regions.map((name) => {
        const group = TREK_REGIONS.find(
          (item) => item.region === name
        );

        if (!group) return null;

        return (
          <div key={group.region}>
            <p className="flex min-h-8 items-center border-l-[3px] border-[#C9A84C] pl-2.5 text-xs font-bold uppercase leading-4 tracking-wide text-[#0f2a20]">
              {group.region}
            </p>

            <ul className="mt-3">
              {group.treks.map((trek) => (
                <li key={trek.slug}>
                  <a
                    href={trek.href ?? `/treks/${trek.slug}`}
                    onMouseEnter={() => handleTrekHover(trek)}
                    onFocus={() => handleTrekHover(trek)}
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

  useEffect(() => {
    return () => cancelClose();
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={openDropdown}
      onMouseLeave={scheduleClose}
      onFocus={openDropdown}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <a
        href={href}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex min-w-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold uppercase leading-5 tracking-[0.12em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] ${
          open
            ? "text-[#e0c277]"
            : isScrolled || isForceWhite
              ? "text-[#111111] hover:text-[#C9A84C]"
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
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>

      <div
        onMouseEnter={openDropdown}
        onMouseLeave={scheduleClose}
        className={`fixed left-1/2 top-[6.4375rem] z-50 max-h-[calc(100dvh-8rem)] w-[min(1360px,98vw)] -translate-x-1/2 overflow-y-auto overscroll-contain pt-3 transition duration-200 2xl:top-[107.5px] ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[6px] h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-[#e3e7e2] bg-white"
        />
        <div className="relative grid overflow-hidden rounded-2xl border border-[#e3e7e2] bg-white shadow-[0_24px_60px_rgba(10,30,22,0.28)] min-[1024px]:grid-cols-[280px_1fr] 2xl:grid-cols-[310px_1fr]">
          <div className="hidden min-h-full flex-col justify-between bg-[#0b2e22] p-5 text-white min-[1024px]:flex 2xl:p-7">
            <div>
              <p className="text-xs font-medium text-[#d4b45a]">
                Himalayan Treks
              </p>
              <h3 className="mt-2 min-h-7 text-xl font-semibold leading-snug">
                {hoveredTrek.name}
              </h3>
              <p className="mt-3 min-h-[72px] text-[13px] leading-6 text-white/70">
                {`Discover the beauty and adventure of ${hoveredTrek.name} in the Himalayas.`}
              </p>
              <div className="group relative mt-5 h-[210px] w-full overflow-hidden rounded-xl border border-white/15 bg-white/10">
                {previewImage && !imageError ? (
                  <img
                    key={previewImage}
                    src={previewImage}
                    alt={hoveredTrek?.name ?? "Himalayan Trek"}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-white/70">
                    <span className="text-5xl">🏔️</span>
                    <p className="px-4 text-sm font-medium">
                      {hoveredTrek?.name ?? "Discover the Himalayas"}
                    </p>
                    <p className="text-[10px] text-white/50">
                      {imageError
                        ? "Please check the image path"
                        : "Add the image path in TREK_REGIONS"}
                    </p>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent px-4 pb-4 pt-12">
                  <p className="text-sm font-semibold text-white">
                    {hoveredTrek?.name ?? "Discover the Himalayas"}
                  </p>
                  <p className="mt-1 text-[10px] text-white/75">
                    Explore the mountain trails
                  </p>
                </div>
              </div>

              <p className="mt-2 text-[10px] text-white/40">
                Hover over a trek to preview its image
              </p>
            </div>

            <div className="mt-6">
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
                  className="rounded-full bg-[#C9A84C] px-5 py-2.5 text-center text-xs font-bold text-[#10241f] transition hover:bg-[#d8bb6a]"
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
                className="rounded-full bg-[#C9A84C] px-4 py-2 text-center text-xs font-bold text-[#10241f]"
              >
                View all treks
              </a>

              <a
                href="/contact"
                onClick={() => setOpen(false)}
                className="rounded-full border border-[#C9A84C] px-4 py-2 text-center text-xs font-semibold text-[#173329]"
              >
                Plan a custom trek
              </a>
            </div>
          </div>

          <div className="hidden items-start gap-x-4 gap-y-5 p-5 2xl:grid 2xl:grid-cols-3">
            {TREK_COLUMNS.map((regions, index) =>
              renderRegionColumn(regions, `wide-${index}`)
            )}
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
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node | null
          )
        ) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <a
        href={href}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex min-w-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold uppercase leading-5 tracking-[0.12em] transition-colors duration-300 ${
          open
            ? "text-[#e0c277]"
            : isScrolled || isForceWhite
              ? "text-[#111111] hover:text-[#C9A84C]"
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
          className={`h-3.5 w-3.5 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </a>

      <div
        className={`absolute left-1/2 top-full z-50 max-h-[calc(100dvh-8rem)] w-[340px] max-w-[90vw] -translate-x-1/2 overflow-y-auto pt-3 transition duration-200 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0"
        }`}
      >
        <span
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
                className="group flex items-center gap-4 rounded-xl border border-transparent p-3 transition-all hover:border-[#e9dfc3] hover:bg-[#faf8f1]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f4f1e6] text-[#9d7d32] group-hover:bg-[#C9A84C] group-hover:text-white">
                  {item.icon}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-[#173329]">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-[11px] leading-4 text-[#788078]">
                    {item.description}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialProfileIcons({
  isLight = false,
}: {
  isLight?: boolean;
}) {
  const iconClassName = `flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
    isLight
      ? "border-[#173f32]/20 text-[#173f32]"
      : "border-white/30 text-white"
  }`;

  return (
    <div
      role="group"
      aria-label="Follow Maya Tours"
      className="flex items-center gap-2"
    >
      <a
        href="https://www.facebook.com/profile.php?id=61597367862343"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClassName}
        title="Facebook"
        aria-label="Facebook"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="currentColor"
        >
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.4v3h2.7v8z" />
        </svg>
      </a>

      <a
        href="https://www.instagram.com/mayatourtravelandtrekking"
        target="_blank"
        rel="noopener noreferrer"
        className={iconClassName}
        title="Instagram"
        aria-label="Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle
            cx="18"
            cy="6"
            r="1"
            fill="currentColor"
            stroke="none"
          />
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
  const [activeCertificate, setActiveCertificate] = useState<
    keyof typeof CERTIFICATES | null
  >(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pathname = usePathname();

  const isPayNowPage = pathname === "/paynow";
  const isWinterSpitiPage = pathname === "/winter-spiti";

  const isForceWhite =
    pathname.startsWith("/treks/") ||
    isPayNowPage ||
    isWinterSpitiPage;

  const closeCertificate = () => setActiveCertificate(null);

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

  useEffect(() => {
    if (!activeCertificate) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCertificate();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeCertificate]);

  return (
    <>
      <ScrollHeader />

      <header
        className="fixed inset-x-0 z-[100] block h-[6.4375rem] min-w-0 max-md:h-24 md:max-lg:h-28 2xl:h-[107.5px]"
        data-scroll-header="true"
      >
        <div
          className="relative flex h-10 min-h-10 items-center overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(90deg, var(--color-006) 0%, var(--clr-0) 50%, var(--color-006) 100%)",
          }}
        >
          <div
            className="pointer-events-none absolute top-0 z-10 h-full w-14"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--color-006), var(--clr-1))",
            }}
          />

          <div
            className="pointer-events-none absolute right-0 top-0 z-10 h-full w-14"
            style={{
              backgroundImage:
                "linear-gradient(to left, var(--color-006), var(--clr-1))",
            }}
          />

          <div
            className="flex h-4.5 min-w-0 items-center whitespace-nowrap text-nowrap [animation-name:announcement-ticker] [animation-duration:40s] [animation-timing-function:linear] [animation-iteration-count:infinite]"
          >
            {MediaLink_data.map((data, index) => (
              <MediaLink
                key={index}
                d={data}
                styles={MediaLink_styles[index]}
              />
            ))}
          </div>
        </div>

        <nav
          className={`flex w-full items-center justify-between gap-2 px-4 py-[0.4375rem] transition-all duration-300 max-xl:gap-4 max-xl:py-2 max-md:px-5 md:max-xl:px-8 xl:px-5 2xl:gap-[0.9375rem] 2xl:px-7.5 2xl:py-[7.5px] ${
            isScrolled || isForceWhite
              ? "bg-white shadow-md"
              : "bg-transparent"
          }`}
          data-component="nav"
          data-scroll-nav="true"
          data-scrolled={isScrolled}
        >
          {/* LOGO */}

          <a
            className="group flex min-w-0 shrink-0 cursor-pointer items-center gap-2.5 sm:gap-3"
            href="/"
            aria-label="Maya Tour Travel and Trekking Agency Home"
          >
            <img
            style={{borderRadius:'100%'}}
              className={`h-11 w-11 shrink-0 rounded-full object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:h-12 sm:w-12 lg:h-[58px] lg:w-[58px] ${
                isScrolled || isForceWhite
                  ? "drop-shadow-[0_1px_3px_rgba(26,73,58,0.18)]"
                  : "drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
              }`}
              alt="Maya Tour Travel and Trekking Agency Logo"
              src={
                isScrolled || isForceWhite
                  ? "/assets/cloned/images/maya-logo-updated.jpeg"
                  : "/assets/cloned/images/maya-logo-updated.png"
              }
              width="150"
              height="150"
            />

            <span
              aria-hidden="true"
              className={`hidden h-8 w-px shrink-0 sm:block ${
                isScrolled || isForceWhite
                  ? "bg-[#C9A84C]/50"
                  : "bg-[#e7c576]/60"
              }`}
            />

            <span className="flex min-w-0 flex-col justify-center leading-none">
              <span
                className={`whitespace-nowrap text-[15px] font-bold uppercase tracking-[0.1em] sm:text-[18px] lg:text-[19px] ${
                  isScrolled || isForceWhite
                    ? "text-[#1A493A]"
                    : "text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]"
                }`}
              >
                Maya{" "}
                <span
                  className={
                    isScrolled || isForceWhite
                      ? "text-[#C9A84C]"
                      : "text-[#f0ca78]"
                  }
                >
                  Tours
                </span>
              </span>

              <span
                className={`mt-1 whitespace-nowrap text-[7.5px] font-semibold uppercase tracking-[0.16em] sm:text-[8.5px] ${
                  isScrolled || isForceWhite
                    ? "text-[#58675f]"
                    : "text-white/90"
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
            className="hidden h-10 w-10 shrink-0 object-contain max-xl:block max-sm:h-8 max-sm:w-8"
          />

          <div
            className={`flex min-w-0 shrink-0 items-center gap-[3.5px] whitespace-nowrap max-xl:hidden 2xl:gap-1 ${
              isScrolled || isForceWhite
                ? "[&>a]:!text-[#111111] [&>a:hover]:!text-[#C9A84C] [&>div>a]:!text-[#111111] [&>div>a:hover]:!text-[#C9A84C]"
                : ""
            }`}
          >
            {NavLink_data.map((data, index) =>
              data.label === "Treks" ? (
                <TreksDropdown
                  key={index}
                  href={data.href}
                  label={data.label}
                  isScrolled={isScrolled}
                  isForceWhite={isForceWhite}
                />
              ) : data.label === "Bookings" ? (
                <BookingsDropdown
                  key={index}
                  href={data.href}
                  label={data.label}
                  isScrolled={isScrolled}
                  isForceWhite={isForceWhite}
                />
              ) : (
                <TextLink key={index} d={data} />
              )
            )}
          </div>

          <div className="flex min-w-0 shrink-0 items-center gap-1.5 max-xl:hidden 2xl:gap-[7.5px]">
            <div className="flex flex-nowrap items-center gap-1.5 2xl:gap-2">
              <button
                type="button"
                onClick={() => setActiveCertificate("hai")}
                className="whitespace-nowrap rounded-md border border-[#c1a766]/50 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#12352B] transition hover:bg-[#12352B] hover:text-white 2xl:px-3 2xl:py-2"
              >
                WFA
              </button>

              <button
                type="button"
                onClick={() => setActiveCertificate("udyam")}
                className="whitespace-nowrap rounded-md border border-[#c1a766]/50 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#12352B] transition hover:bg-[#12352B] hover:text-white 2xl:px-3 2xl:py-2"
              >
                URC
              </button>
            </div>

            <img
              src="/assets/cloned/images/himachal-tourism-logo.webp"
              alt="Himachal Tourism"
              className="h-10 w-auto shrink-0 object-contain 2xl:h-12"
              style={{ borderRadius: "5px" }}
            />

            <SocialProfileIcons
              isLight={isScrolled || isForceWhite}
            />

            <a
              className="flex min-w-0 shrink-0 cursor-pointer items-center gap-[5.3px] whitespace-nowrap rounded-full border border-[#25D366] bg-[#25D366] px-3 py-[0.4375rem] text-[0.5625rem] font-bold uppercase leading-[0.875rem] tracking-[1.37px] text-white transition-all hover:bg-[#128C7E] 2xl:px-3.5"
              href="https://wa.me/919805607017?text=Hi%20Maya%20Tour%20Travel%2C%20I%20want%20to%20plan%20a%20Himachal%20trip."
            >
              <Icon />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new Event("maya:open-trip-enquiry")
                )
              }
              aria-haspopup="dialog"
              className="flex min-w-0 shrink-0 items-center gap-[5.3px] whitespace-nowrap rounded-full bg-[#C9A84C] px-3.5 py-[0.4375rem] text-[0.5625rem] font-bold uppercase leading-[0.875rem] tracking-[1.37px] text-white transition-all hover:bg-[#ddc16f] 2xl:px-[17.5px]"
            >
              Plan Trip
            </button>

            <a
              className="flex min-w-0 shrink-0 items-center gap-[5.3px] whitespace-nowrap rounded-full bg-[#2563EB] px-3.5 py-[0.4375rem] text-[0.5625rem] font-bold uppercase leading-[0.875rem] tracking-[1.37px] text-white transition-all hover:bg-[#1D4ED8] 2xl:px-[17.5px]"
              href="/paynow"
            >
              <Icon2 />
              Pay Now
            </a>
          </div>

          <button
            className="hidden min-w-0 shrink-0 items-center gap-1.5 rounded-full border border-[#173f32] bg-white px-3 py-2 text-[0.625rem] font-bold uppercase text-[#111111] shadow-sm max-xl:flex"
            type="button"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setIsMobileMenuOpen((open) => !open)
            }
          >
            <Icon3 />
            {isMobileMenuOpen ? "Close" : "Menu"}
          </button>
        </nav>

        <div
          id="mobile-navigation"
          hidden={!isMobileMenuOpen}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-[#e5e7eb] bg-white px-5 py-4 shadow-lg xl:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1"
          >
            {NavLink_data.filter(
              (item) => item.label !== "Bookings"
            ).map((item) => (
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
            <div className="mt-3 flex flex-col gap-2 border-t border-[#e5e7eb] pt-4">
              <p className="px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a88639]">
                Registration &amp; Certifications
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setActiveCertificate("hai");
                }}
                className="w-full rounded-lg border border-[#c1a766]/50 bg-white px-3 py-3 text-left text-xs font-semibold text-[#12352B] hover:bg-[#f4f1e6]"
              >
                WFA
                <span className="ml-2 text-[10px] text-[#a88639]">
                  View Certificate ↗
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setActiveCertificate("udyam");
                }}
                className="w-full rounded-lg border border-[#c1a766]/50 bg-white px-3 py-3 text-left text-xs font-semibold text-[#12352B] hover:bg-[#f4f1e6]"
              >
                URC
                <span className="ml-2 text-[10px] text-[#a88639]">
                  View Certificate ↗
                </span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.dispatchEvent(
                  new Event("maya:open-trip-enquiry")
                );
              }}
              aria-haspopup="dialog"
              className="mt-2 rounded-full bg-[#C9A84C] px-5 py-3 text-center text-sm font-bold text-[#10241f]"
            >
              Plan Trip
            </button>

            <a
              href="/paynow"
              onClick={() => setIsMobileMenuOpen(false)}
              className="rounded-full bg-[#2563eb] px-5 py-3 text-center text-sm font-bold text-white"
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
              <span className="text-xs font-medium text-[#68766e]">
                Social profiles
              </span>
              <SocialProfileIcons isLight />
            </div>
          </nav>
        </div>
      </header>

      {activeCertificate && (
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 p-3 sm:p-5"
          onClick={closeCertificate}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={CERTIFICATES[activeCertificate].title}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl bg-white p-3 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="text-sm font-bold text-[#12352B] sm:text-base">
                {CERTIFICATES[activeCertificate].title}
              </h3>

              <button
                type="button"
                onClick={closeCertificate}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#12352B] text-lg text-white hover:bg-[#c1a766]"
              >
                ✕
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-1">
              {CERTIFICATES[activeCertificate].images.map(
                (image, index) => (
                  <div
                    key={image}
                    className="flex flex-col items-center gap-2"
                  >
                    <img
                      src={image}
                      alt={`${CERTIFICATES[activeCertificate].title} ${index + 1}`}
                      className="max-h-[70dvh] w-full rounded-lg object-contain"
                    />

                    {CERTIFICATES[activeCertificate].images.length > 1 && (
                      <p className="text-xs font-medium text-gray-500">
                        Certificate {index + 1}
                      </p>
                    )}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
