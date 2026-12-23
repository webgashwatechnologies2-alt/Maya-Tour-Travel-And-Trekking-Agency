"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import SiteHeader from "../../components/site-header";
import ExploreSection from "../../sections/explore-section";
import { submitLead } from "../../../lib/lead-submission";

const THEME = {
  "--accent": "#C9A84C",
  "--accent-hover": "#d8bb6a",
  "--accent-soft": "#fbf5e4",
  "--accent-line": "#ead9a6",
  "--accent-text": "#8a6a28",
  "--accent-ink": "#10241f",
  "--brand": "#153f32",
} as React.CSSProperties;

const FONT_FAMILY = 'Poppins, "Poppins Fallback", sans-serif';
const WHATSAPP_NUMBER = "919805607017";

const iconPaths: Record<string, React.ReactNode> = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  mountain: <path d="M3 20l6-11 4 6 3-4 5 9H3z" />,
  ruler: (
    <path d="M3 17L17 3l4 4L7 21l-4-4zM8 12l2 2M11 9l2 2M14 6l2 2" />
  ),
  gauge: (
    <>
      <path d="M4 18a8 8 0 1116 0" />
      <path d="M12 18l4-6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  arrow: <path d="M9 5l7 7-7 7" />,
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
    </>
  ),
  shield: (
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" />
  ),
  group: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5M15 14.5c3 0 6 1.5 6 4.5" />
    </>
  ),
  leaf: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8" />,
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4V8z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  temple: <path d="M3 21h18M5 21V11M19 21V11M3 11l9-6 9 6M9 21v-6h6v6" />,
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

interface TrekData {
  slug?: string;
  kind?: "trek" | "tour";
  name: string;
  region: string;
  duration: string;
  price: string;
  altitude: string;
  distance: string;
  difficulty: string;
  bestTime: string;
  description: string;
  tags: string[];
  itinerary: Array<{
    day: string;
    title: string;
    description: string;
    highlights: string[];
  }>;
  highlights: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  packingList: Array<{
    category: string;
    items: string[];
  }>;
  fitness: string[];
  seasons: Array<{
    title: string;
    text: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  included?: string[];
  excluded?: string[];
  bookingSteps?: Array<{
    title: string;
    description: string;
  }>;
  cancellationPolicy?: Array<{
    timing: string;
    refund: string;
  }>;
  bookingNote?: string;
  galleryTitle?: string;
  insurancePrice?: number;
  insuranceDistance?: string;
  otherTreks: Array<{
    name: string;
    href: string;
    duration: string;
  }>;
  images?: {
    main: string;
    leftTop: string;
    leftBottom: string;
    right: string;
  };
}


export default function TrekPage({ trekData }: { trekData: TrekData }) {
  const isChurdhar =
    trekData.slug === "churdhar-trek" ||
    /churdhar/i.test(trekData.name);

  const isTour = trekData.kind === "tour" && !isChurdhar;
  const itemLabel = isTour ? "trip" : "trek";

  const distanceText = String(trekData.insuranceDistance ?? trekData.distance ?? "");
  const distanceMatch = distanceText.match(/\d+(?:\.\d+)?/);
  const trekDistanceKm = distanceMatch ? Number(distanceMatch[0]) : isChurdhar ? 18 : null;

  const computedInsurancePrice =
    trekDistanceKm !== null ? (trekDistanceKm <= 25 ? 300 : 500) : null;

  const insurancePrice =
    trekData.insurancePrice ?? computedInsurancePrice;

  // Show insurance when we have a known price (explicit or distance-based).
  // For pages with no distance info, only show when price is explicitly configured.
  const showInsurance = insurancePrice !== null;
  const insuranceDistanceLabel =
    trekData.insuranceDistance ?? (trekDistanceKm !== null ? trekData.distance : "Confirmed during booking");

  const [openDays, setOpenDays] = useState<number[]>([0]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState("overview");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    people: "",
    city: "",
  });

  const [leadStatus, setLeadStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [leadError, setLeadError] = useState("");
  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareMenuRef = useRef<HTMLDivElement>(null);
  const allOpen = openDays.length === trekData.itinerary.length;

  const toggleDay = (i: number) =>
    setOpenDays((prev) =>
      prev.includes(i) ? prev.filter((d) => d !== i) : [...prev, i]
    );

  const baseMessage = `Hi Maya Tour and Travel, I want details and availability for the ${trekData.name}.`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    baseMessage
  )}`;

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    setLeadStatus("sending");
    setLeadError("");

    try {
      await submitLead("trek-enquiry", {
        trek: trekData.name,
        name: form.name.trim(),
        phone: form.phone.trim(),
        date: form.date,
        people: form.people,
        city: form.city.trim(),
        website: String(formData.get("website") ?? ""),
      });

      setForm({
        name: "",
        phone: "",
        date: "",
        people: "",
        city: "",
      });

      setLeadStatus("success");
    } catch (error) {
      setLeadError(
        error instanceof Error
          ? error.message
          : "Your enquiry could not be sent. Please try again."
      );

      setLeadStatus("error");
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    const sectionIds = [
      "overview",
      ...(showInsurance ? ["insurance"] : []),
      "plan",
      "highlights",
      "included",
      "pack",
      "booking",
      "faqs",
    ];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [showInsurance]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        shareMenuRef.current &&
        !shareMenuRef.current.contains(event.target as Node)
      ) {
        setShowShareMenu(false);
      }
    };

    if (showShareMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showShareMenu]);

  const handleShare = async (platform: string) => {
    const url = window.location.href;
    const title = trekData.name;
    const text = trekData.description;

    let shareUrl = "";

    switch (platform) {
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(
          `${title}\n${text}\n${url}`
        )}`;
        break;

      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`;
        break;

      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          `${title} - ${text}`
        )}&url=${encodeURIComponent(url)}`;
        break;

      case "copy":
        await navigator.clipboard.writeText(url);
        alert("Link copied to clipboard!");
        setShowShareMenu(false);
        return;

      default:
        return;
    }

    window.open(shareUrl, "_blank", "width=600,height=400");
    setShowShareMenu(false);
  };

  // Insurance tab is displayed only for eligible treks.
  const tabs = [
    { id: "overview", label: "Overview" },

    ...(showInsurance
      ? [{ id: "insurance", label: "Insurance" }]
      : []),

    { id: "plan", label: "Day-wise plan" },
    { id: "highlights", label: "Highlights" },

    ...(trekData.included?.length || trekData.excluded?.length
      ? [{ id: "included", label: "Included" }]
      : []),

    { id: "pack", label: "What to pack" },

    ...(trekData.bookingSteps?.length
      ? [{ id: "booking", label: "Booking" }]
      : []),

    ...(trekData.faqs.length
      ? [{ id: "faqs", label: "FAQs" }]
      : []),
  ];

  const trekDetails = [
    {
      icon: "clock",
      label: "Duration",
      value: trekData.duration,
    },
    {
      icon: "mountain",
      label: isTour ? "Terrain" : "Altitude",
      value: trekData.altitude,
    },
    {
      icon: "ruler",
      label: isTour ? "Route" : "Distance",
      value: trekData.distance,
    },
    {
      icon: "gauge",
      label: isTour ? "Conditions" : "Difficulty",
      value: trekData.difficulty,
    },
    {
      icon: "calendar",
      label: "Best time",
      value: trekData.bestTime,
    },
    {
      icon: "pin",
      label: "Region",
      value: trekData.region,
    },
  ];

  const gallery = trekData.images ?? {
    main: "/assets/cloned/images/treaks.webp",
    leftTop: "/assets/cloned/images/himachal3.webp",
    leftBottom: "/assets/cloned/images/ttvalley.webp",
    right: "/assets/cloned/images/bgtreak.webp",
  };

  const routeDescriptor =
    trekData.tags[3] && !/verified trek/i.test(trekData.tags[3])
      ? trekData.tags[3]
      : null;

  const visibleTags = [
    trekData.region,
    trekData.duration,
    trekData.difficulty,
    routeDescriptor,
  ].filter((tag): tag is string => Boolean(tag));

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-[#dfe3de] bg-white px-3.5 py-2.5 text-sm text-[#14221c] placeholder:text-[#a3ada7] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25";

  return (
    <>
      <SiteHeader />

      <main
        id="main-content"
        tabIndex={-1}
        style={{ ...THEME, fontFamily: FONT_FAMILY }}
        className="min-h-screen bg-white pb-20 pt-[6.7rem] text-[#14221c] antialiased lg:pb-0"
      >
        <div
          className="bg-gradient-to-r from-[#194739] to-[#194739] text-white shadow-lg"
        >
          <div className="mx-auto max-w-[1300px] px-4 py-4 sm:px-6 lg:px-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="flex items-center gap-2">
                <Icon
                  name="pin"
                  className="h-5 w-5 text-[#C9A84C]"
                />

                <div>
                  <div className="text-xs text-blue-200">
                    Himachal Pradesh · {trekData.region}
                  </div>

                  <div className="text-sm font-bold">
                    {trekData.name}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <Icon name="clock" className="h-4 w-4" />
                <span>{trekData.duration}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-xs sm:text-sm">
                  {trekData.price === "Price on request" ? (
                    <span className="font-bold text-[#C9A84C]">
                      {trekData.price}
                    </span>
                  ) : (
                    <>
                      From{" "}
                      <span className="font-bold text-[#C9A84C]">
                        {trekData.price}
                      </span>{" "}
                      / person
                    </>
                  )}
                </div>

                <a
                  href="#enquiry"
                  className="rounded-full bg-[#C9A84C] px-5 py-2 text-xs font-bold text-[#10241f] shadow-md transition-all hover:scale-105 hover:bg-[#d8bb6a]"
                >
                  Book Now
                </a>
              </div>
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-[1300px] px-4 pt-6 sm:px-6 lg:px-0">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-gray-500"
          >
            <Link href="/" className="transition hover:text-blue-600">
              Home
            </Link>
            <span>/</span>
            <Link
              href={isTour ? "/#tour-packages" : "/treks"}
              className="transition hover:text-blue-600"
            >
              {isTour ? "Himachal Tours" : "Treks"}
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-700">
              {trekData.name}
            </span>
          </nav>

          <div className="mb-4 flex flex-wrap gap-2">
            {visibleTags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className={`rounded-full border px-4 py-1.5 text-xs font-bold shadow-sm ${index % 4 === 0
                    ? "border-green-200 bg-gradient-to-r from-green-50 to-green-100 text-green-700"
                    : index % 4 === 1
                      ? "border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700"
                      : index % 4 === 2
                        ? "border-yellow-200 bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-700"
                        : "border-purple-200 bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700"
                  }`}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="mb-3 flex items-start justify-between gap-4">
            <h1 className="text-2xl font-semibold leading-tight text-gray-900 sm:text-3xl md:text-3xl">
              {trekData.name} - {trekData.region}
            </h1>
            <div className="relative">
              <button
                onClick={() => setShowShareMenu(!showShareMenu)}
                aria-expanded={showShareMenu}
                className="flex shrink-0 items-center gap-2 rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-500 transition hover:border-blue-400 hover:text-blue-600"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>

                Share
              </button>

              {showShareMenu && (
                <div
                  ref={shareMenuRef}
                  className="absolute right-0 top-full z-50 mt-2 w-48 rounded-lg border border-gray-200 bg-white shadow-xl"
                >
                  <button
                    onClick={() => handleShare("whatsapp")}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-green-50"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-green-600" />
                    WhatsApp
                  </button>

                  <button
                    onClick={() => handleShare("facebook")}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-blue-50"
                  >
                    Facebook
                  </button>

                  <button
                    onClick={() => handleShare("twitter")}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-sky-50"
                  >
                    Twitter
                  </button>

                  <button
                    onClick={() => handleShare("copy")}
                    className="flex w-full items-center gap-3 border-t border-gray-200 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
                  >
                    Copy Link
                  </button>
                </div>
              )}
            </div>
          </div>

          <p className="mb-6 max-w-4xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Explore the route overview, day-wise plan, and practical notes for
            this {itemLabel} before you enquire.
          </p>

          {trekData.galleryTitle && (
            <h2 className="mb-3 text-xl font-semibold text-[#0f2a20]">
              {trekData.galleryTitle}
            </h2>
          )}

          <div className="grid h-[240px] grid-cols-1 grid-rows-1 gap-3 sm:h-[300px] md:grid-cols-[1fr_1.7fr_1fr] lg:h-[380px]">
            <div className="hidden min-h-0 grid-rows-2 gap-3 md:grid">
              <div className="group relative min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] shadow-md transition-all duration-300 hover:shadow-xl">
                <img
                  src={gallery.leftTop}
                  alt={`Himalayan peaks near ${trekData.name}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="group relative min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] shadow-md transition-all duration-300 hover:shadow-xl">
                <img
                  src={gallery.leftBottom}
                  alt={`Mountain valley near ${trekData.name}`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </div>

            <div className="group relative min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] shadow-lg transition-all duration-300 hover:shadow-2xl">
              <img
                src={gallery.main}
                alt={`${trekData.name} summit`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            <div className="group relative hidden min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] shadow-md transition-all duration-300 hover:shadow-xl md:block">
              <img
                src={gallery.right}
                alt="Himachal mountain scenery"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1300px] gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-0">
          <div className="min-w-0">
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#55655c]">
              <p>{trekData.description}</p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-[#e7ebe6] py-6 sm:grid-cols-3">
              {trekDetails.map((d) => (
                <div key={d.label} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                    <Icon name={d.icon} className="h-5 w-5" />
                  </span>

                  <div className="min-w-0">
                    <p className="text-[11px] text-[#78837d]">
                      {d.label}
                    </p>

                    <p className="text-[13px] font-semibold leading-5 text-[#0f2a20]">
                      {d.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="sticky top-[6.5rem] z-30 -mx-4 mt-8 bg-white/95 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0">
              <div className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-[#e3e7e2] bg-white p-1.5 shadow-sm">
                {tabs.map((t) => (
                  <a
                    key={t.id}
                    href={`#${t.id}`}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${activeTab === t.id
                        ? "bg-[var(--brand)] text-white"
                        : "text-[#55655c] hover:text-[#0f2a20]"
                      }`}
                  >
                    {t.label}
                  </a>
                ))}
              </div>
            </div>

            {showInsurance && (
              <section
                id="insurance"
                className="mt-8 overflow-hidden rounded-2xl border border-[#ead9a6] bg-gradient-to-r from-[#fbf5e4] to-white p-5 sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#153f32] text-[#C9A84C]">
                      <Icon name="shield" className="h-7 w-7" />
                    </span>

                    <div>
                      <h2 className="text-lg font-bold text-[#153f32]">
                        Trek Insurance
                      </h2>

                      <p className="mt-1 text-sm leading-6 text-[#66736b]">
                        Travel with added peace of mind. Insurance charges
                        are calculated according to the trek distance.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#ead9a6] bg-white px-5 py-3 sm:min-w-[155px] sm:text-center">
                    <p className="text-xs font-medium text-[#78837d]">
                      Insurance Charges
                    </p>

                    <p className="mt-1 text-2xl font-bold text-[#153f32]">
                      ₹{insurancePrice}
                    </p>

                    <p className="text-xs text-[#78837d]">
                      Per Person
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#ead9a6] pt-4 text-xs">
                  <span className="rounded-full bg-white px-3 py-2 font-semibold text-[#153f32]">
                    Trek Distance: {insuranceDistanceLabel}
                  </span>

                  <span className="rounded-full bg-white px-3 py-2 font-semibold text-[#8a6a28]">
                    {insurancePrice <= 300
                      ? "Up to 25 km - ₹300/person"
                      : "Above 25 km - ₹500/person"}
                  </span>
                </div>

                <p className="mt-3 text-[11px] leading-5 text-[#78837d]">
                  Insurance coverage and benefits are subject to the
                  applicable insurance policy and terms.
                </p>
              </section>
            )}

            <section id="overview" className="scroll-mt-40 pt-8">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                Trip overview
              </h2>

              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#55655c]">
                {isTour
                  ? "This suggested winter road trip crosses Kinnaur and Spiti. Daily routes and stops may change with current weather, road access and official restrictions. Review the day-wise outline and preparation notes before confirming your plans."
                  : `This ${trekData.duration.toLowerCase()} route in ${trekData.region} is graded ${trekData.difficulty.toLowerCase()} and covers ${trekData.distance}. Review the day-wise outline and preparation notes before confirming your plans.`}
              </p>
            </section>

            <section id="plan" className="scroll-mt-40 pt-12">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                  Day-wise plan
                </h2>

                <button
                  type="button"
                  onClick={() =>
                    setOpenDays(
                      allOpen
                        ? []
                        : trekData.itinerary.map((_, i) => i)
                    )
                  }
                  className="text-xs font-semibold text-[var(--accent-text)] hover:underline"
                >
                  {allOpen ? "Collapse all" : "Expand all"}
                </button>
              </div>

              <p className="mt-2 text-sm leading-6 text-[#66736b]">
                This is a planning outline. Daily routes and timings may
                change with weather, trail access, and local conditions.
              </p>

              <div className="mt-6 space-y-3">
                {trekData.itinerary.map((day, i) => {
                  const isOpen = openDays.includes(i);

                  return (
                    <div
                      key={day.day}
                      className={`relative rounded-xl border transition ${isOpen
                          ? "border-[var(--accent-line)] bg-[var(--accent-soft)]"
                          : "border-[#e3e7e2] bg-white"
                        }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleDay(i)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-3 px-5 py-4 text-left"
                      >
                        <span className="rounded-md bg-[var(--brand)] px-2.5 py-1 text-[11px] font-semibold text-white">
                          {day.day}
                        </span>

                        <span className="flex-1 text-sm font-semibold text-[#0f2a20]">
                          {day.title}
                        </span>

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${isOpen
                              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                              : "border-[#d5ddd5] text-[#55655c]"
                            }`}
                        >
                          <Icon
                            name={isOpen ? "x" : "plus"}
                            className="h-3.5 w-3.5"
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-5 pb-5">
                          <p className="text-sm leading-7 text-[#55655c]">
                            {day.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {day.highlights.map((h) => (
                              <span
                                key={h}
                                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-line)] bg-white px-3 py-1 text-xs text-[#55655c]"
                              >
                                <Icon
                                  name="check"
                                  className="h-3 w-3 text-[var(--accent-text)]"
                                />
                                {h}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="highlights" className="scroll-mt-40 pt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                {isTour ? "Trip highlights" : "Trek highlights"}
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {trekData.highlights.map((h) => (
                  <article
                    key={h.title}
                    className="rounded-xl border border-[#e3e7e2] bg-white p-5"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                      <Icon name={h.icon} className="h-5 w-5" />
                    </span>

                    <h3 className="mt-4 text-[15px] font-semibold text-[#0f2a20]">
                      {h.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#66736b]">
                      {h.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {(Boolean(trekData.included?.length) ||
              Boolean(trekData.excluded?.length)) && (
                <section id="included" className="scroll-mt-40 pt-12">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                    What&apos;s included in {trekData.name}
                  </h2>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {trekData.included?.length ? (
                      <div className="rounded-xl border border-[#cfe5d6] bg-[#f1f8f3] p-5">
                        <h3 className="text-[15px] font-semibold text-[#0f2a20]">
                          Includes
                        </h3>

                        <ul className="mt-3 space-y-2">
                          {trekData.included.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[13px] leading-5 text-[#46564d]"
                            >
                              <Icon
                                name="check"
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2f7a52]"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {trekData.excluded?.length ? (
                      <div className="rounded-xl border border-[var(--accent-line)] bg-[var(--accent-soft)] p-5">
                        <h3 className="text-[15px] font-semibold text-[#0f2a20]">
                          Excludes
                        </h3>

                        <ul className="mt-3 space-y-2">
                          {trekData.excluded.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-[13px] leading-5 text-[#46564d]"
                            >
                              <Icon
                                name="x"
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </section>
              )}

            <section id="pack" className="scroll-mt-40 pt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                What to pack
              </h2>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {trekData.packingList.map((cat, i) => (
                  <div
                    key={cat.category}
                    className={`rounded-xl border p-5 ${i % 2 === 0
                        ? "border-[#cfe5d6] bg-[#f1f8f3]"
                        : "border-[var(--accent-line)] bg-[var(--accent-soft)]"
                      }`}
                  >
                    <h3 className="text-[15px] font-semibold text-[#0f2a20]">
                      {cat.category}
                    </h3>

                    <ul className="mt-3 space-y-2">
                      {cat.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-5 text-[#46564d]"
                        >
                          <Icon
                            name="check"
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2f7a52]"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {(trekData.fitness.length > 0 ||
              trekData.seasons.length > 0) && (
                <section className="pt-12">
                  <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                    {isTour
                      ? "Winter travel & best time"
                      : "Difficulty & best time"}
                  </h2>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#e3e7e2] bg-white p-5">
                      <h3 className="text-[15px] font-semibold text-[#0f2a20]">
                        {isTour ? "Travel conditions" : "Difficulty level"}
                      </h3>

                      <p className="mt-3 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--accent-text)]">
                        {trekData.difficulty}
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#66736b]">
                        {isTour
                          ? "Winter road access can change. Confirm the current route and local conditions before booking."
                          : "Review the preparation notes below and confirm that the route suits your experience and fitness before booking."}
                      </p>

                      <p className="mt-4 text-xs font-semibold text-[#0f2a20]">
                        {isTour
                          ? "Winter travel notes"
                          : "Preparation guidance"}
                      </p>

                      <ul className="mt-2 space-y-1.5">
                        {trekData.fitness.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 text-[13px] text-[#55655c]"
                          >
                            <Icon
                              name="check"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                            />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-[#e3e7e2] bg-white p-5">
                      <h3 className="text-[15px] font-semibold text-[#0f2a20]">
                        Recommended season
                      </h3>

                      <p className="mt-3 rounded-lg bg-[#f6f7f4] p-4 text-sm font-semibold text-[#0f2a20]">
                        {trekData.bestTime}
                      </p>

                      <p className="mt-3 text-[13px] leading-6 text-[#66736b]">
                        Mountain weather and trail access can change. Confirm
                        current conditions and departure dates with the team
                        before travel.
                      </p>
                    </div>
                  </div>
                </section>
              )}
          </div>

          <aside className="lg:sticky lg:top-[7rem] lg:self-start">
            <div className="rounded-2xl border border-[#e3e7e2] bg-white p-6 shadow-[0_10px_30px_rgba(15,50,32,0.06)]">
              <span className="inline-block rounded-md bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-ink)]">
                {trekData.region} Region
              </span>

              <p className="mt-3 text-2xl font-bold text-[#0f2a20]">
                {trekData.duration.toLowerCase()}
              </p>

              <p className="mt-1 text-xs text-[#78837d]">
                {trekData.name}
              </p>

              <ul className="mt-5 space-y-2.5 text-[13px] text-[#55655c]">
                <li className="flex items-center gap-2.5">
                  <Icon
                    name="mountain"
                    className="h-4 w-4 text-[var(--accent-text)]"
                  />
                  {isTour ? "Terrain" : "Altitude"} {trekData.altitude}
                </li>

                <li className="flex items-center gap-2.5">
                  <Icon
                    name="calendar"
                    className="h-4 w-4 text-[var(--accent-text)]"
                  />
                  {trekData.bestTime}
                </li>

                <li className="flex items-center gap-2.5">
                  <Icon
                    name="ruler"
                    className="h-4 w-4 text-[var(--accent-text)]"
                  />
                  {trekData.distance}
                </li>
              </ul>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  {
                    icon: "clock",
                    title: "Plan",
                    sub: `${trekData.itinerary.length} days`,
                  },
                  {
                    icon: "calendar",
                    title: "Season",
                    sub: trekData.bestTime,
                  },
                  {
                    icon: "gauge",
                    title: isTour ? "Conditions" : "Level",
                    sub: trekData.difficulty,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[#e7ebe6] px-2 py-3 text-center"
                  >
                    <Icon
                      name={item.icon}
                      className="mx-auto h-5 w-5 text-[var(--accent-text)]"
                    />

                    <p className="mt-1.5 text-[11px] font-semibold text-[#0f2a20]">
                      {item.title}
                    </p>

                    <p className="text-[10px] text-[#78837d]">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="#enquiry"
                className="mt-5 flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)]"
              >
                Get my free plan
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1f8f4d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#187a40]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            <form
              id="enquiry"
              onSubmit={submitForm}
              className="mt-5 scroll-mt-32 rounded-2xl border border-[#e3e7e2] bg-[#f8f9f6] p-6"
            >
              <input
                className="hidden"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <h3 className="text-sm font-semibold text-[#0f2a20]">
                Get the exact plan for your dates
              </h3>

              <label className="mt-4 block text-xs font-medium text-[#55655c]">
                Your name

                <input
                  className={inputClass}
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                />
              </label>

              <label className="mt-3 block text-xs font-medium text-[#55655c]">
                WhatsApp number

                <input
                  className={inputClass}
                  type="tel"
                  inputMode="tel"
                  placeholder="10-digit number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  pattern="[0-9+() -]{8,20}"
                  required
                />
              </label>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium text-[#55655c]">
                  {isTour ? "Travel date" : "Trek date"}

                  <input
                    className={inputClass}
                    type="date"
                    value={form.date}
                    onChange={(e) =>
                      setForm({ ...form, date: e.target.value })
                    }
                  />
                </label>

                <label className="block text-xs font-medium text-[#55655c]">
                  Travellers

                  <input
                    className={inputClass}
                    type="number"
                    min={1}
                    placeholder="2"
                    value={form.people}
                    onChange={(e) =>
                      setForm({ ...form, people: e.target.value })
                    }
                  />
                </label>
              </div>

              <label className="mt-3 block text-xs font-medium text-[#55655c]">
                Starting city

                <input
                  className={inputClass}
                  placeholder={isTour ? "e.g. Shimla" : "e.g. Delhi"}
                  value={form.city}
                  onChange={(e) =>
                    setForm({ ...form, city: e.target.value })
                  }
                />
              </label>

              <button
                type="submit"
                disabled={leadStatus === "sending"}
                className="mt-5 w-full rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {leadStatus === "sending"
                  ? "Sending enquiry…"
                  : "Send me the plan"}
              </button>

              {leadStatus === "success" ? (
                <p
                  role="status"
                  className="mt-3 text-center text-sm text-[#245744]"
                >
                  Thanks — your enquiry has been sent.
                </p>
              ) : leadStatus === "error" ? (
                <p
                  role="alert"
                  className="mt-3 text-center text-sm text-red-700"
                >
                  {leadError}
                </p>
              ) : (
                <p className="mt-3 text-center text-[11px] leading-5 text-[#78837d]">
                  Your request is emailed to our team. No payment needed to
                  enquire.
                </p>
              )}
            </form>
          </aside>
        </div>

        {trekData.faqs.length > 0 && (
          <section
            id="faqs"
            className="scroll-mt-32 bg-[#f6f7f4] px-4 py-16 sm:px-6 lg:px-0"
          >
            <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-semibold text-[var(--accent-text)]">
                  FAQs
                </p>

                <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[#0f2a20]">
                  Questions about this {itemLabel}
                </h2>

                <p className="mt-4 max-w-[340px] text-sm leading-7 text-[#66736b]">
                  Difficulty, best season, fitness and group plans. Still
                  have a question? Our team replies on WhatsApp.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1f8f4d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#187a40]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="space-y-3">
                {trekData.faqs.map((faq, i) => {
                  const isOpen = openFaq === i;

                  return (
                    <div
                      key={faq.question}
                      className={`rounded-xl border bg-white transition ${isOpen
                          ? "border-[var(--accent-line)] bg-[var(--accent-soft)]"
                          : "border-[#e3e7e2]"
                        }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaq(isOpen ? null : i)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#0f2a20]"
                      >
                        {faq.question}

                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${isOpen
                              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                              : "border-[#d5ddd5] text-[#55655c]"
                            }`}
                        >
                          <Icon
                            name={isOpen ? "x" : "plus"}
                            className="h-3.5 w-3.5"
                          />
                        </span>
                      </button>

                      {isOpen && (
                        <p className="px-5 pb-5 text-sm leading-7 text-[#55655c]">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {trekData.bookingSteps?.length && (
          <section
            id="booking"
            className="scroll-mt-32 bg-[#f6f7f4] px-4 py-16 sm:px-6 lg:px-0"
          >
            <div className="mx-auto max-w-[1300px]">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-text)]">
                Booking information
              </p>

              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0f2a20]">
                Booking information for {trekData.name}
              </h2>

              <p className="mt-4 max-w-3xl text-sm leading-7 text-[#66736b]">
                Reserve your spot for the {trekData.name} with ease by
                following these simple steps.
              </p>

              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {trekData.bookingSteps.map((step, index) => (
                  <article
                    key={step.title}
                    className="rounded-xl border border-[#e3e7e2] bg-white p-5"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent-text)]">
                      {index + 1}
                    </span>

                    <h3 className="mt-4 text-[15px] font-semibold text-[#0f2a20]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#66736b]">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>

              {trekData.cancellationPolicy?.length ? (
                <div className="mt-8 rounded-xl border border-[#e3e7e2] bg-white p-5">
                  <h3 className="text-lg font-semibold text-[#0f2a20]">
                    Cancellation policy
                  </h3>

                  <ul className="mt-4 divide-y divide-[#e7ebe6]">
                    {trekData.cancellationPolicy.map((item) => (
                      <li
                        key={item.timing}
                        className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:justify-between sm:gap-6"
                      >
                        <span className="font-medium text-[#0f2a20]">
                          {item.timing}
                        </span>

                        <span className="text-[#66736b]">
                          {item.refund}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {trekData.bookingNote && (
                    <p className="mt-4 text-xs leading-6 text-[#78837d]">
                      {trekData.bookingNote}
                    </p>
                  )}
                </div>
              ) : null}
            </div>
          </section>
        )}

        {(!isTour || trekData.otherTreks.length > 0) && (
          <section className="px-4 py-14 sm:px-6 lg:px-0">
            <div className="mx-auto max-w-[1300px]">
              <h2 className="text-xl font-semibold text-[#0f2a20]">
                {isTour
                  ? "More trips"
                  : `More treks in ${trekData.region}`}
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">
                {trekData.otherTreks.map((trek) => (
                  <Link
                    key={trek.name}
                    href={trek.href}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--accent-line)] bg-[var(--accent-soft)] px-4 py-2.5 text-[13px] font-medium text-[var(--accent-text)] transition hover:border-[var(--accent)] hover:bg-white"
                  >
                    {trek.name}

                    <span className="text-[11px] text-[#78837d]">
                      {trek.duration}
                    </span>

                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-[#e3e7e2] bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
          <a
            href="#enquiry"
            className="flex flex-1 items-center justify-center rounded-full bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-[var(--accent-ink)]"
          >
            Get my free plan
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-[#1f8f4d] text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </main>

      <footer
        aria-label="Site footer"
        className="border-t border-[#e7e9e2] bg-white"
      >
        <ExploreSection />
      </footer>
    </>
  );
}

