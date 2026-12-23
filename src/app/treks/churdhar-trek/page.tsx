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
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const trekDetails = [
  { icon: "clock", label: "Duration", value: "2-3 Days" },
  { icon: "mountain", label: "Altitude", value: "3,647 m (11,965 ft)" },
  { icon: "ruler", label: "Distance", value: "~18 km round trip" },
  { icon: "gauge", label: "Difficulty", value: "Moderate" },
  { icon: "calendar", label: "Best time", value: "Late June to Early October" },
  { icon: "pin", label: "Region", value: "Shimla" },
];

const gallery = {
  main: "/assets/cloned/images/churdhar.webp",
  leftTop:
    "/assets/cloned/images/om.webp",
  leftBottom:
    "/assets/cloned/images/chdr.webp",
  right:
    "/assets/cloned/images/chdrtrk.webp",
};

const overviewTags = [
  "Churdhar Peak",
  "Churdhar Temple",
  "Oak & Deodar Forests",
  "Sunset Views",
  "Sunrise Views",
  "Wildlife Spotting",
  "Himalayan Monal",
  "Sirmour",
];

const itinerary = [
  {
    day: "Day 1",
    title: "Arrival & Acclimatization",
    description:
      "Drive from Shimla to Nohra Dhar (trek base). Short acclimatization walk through pine forests. Overnight stay in camps/homestay.",
    highlights: [
      "Scenic drive through Shimla hills",
      "Forest walk introduction",
      "Camp setup and briefing",
    ],
  },
  {
    day: "Day 2",
    title: "Summit Ascent",
    description:
      "Early morning start towards Churdhar Peak. Ascend through oak and deodar forests with panoramic views. Visit the ancient Churdhar Temple at summit. Witness breathtaking sunset views. Overnight at summit camp.",
    highlights: [
      "360° Himalayan views",
      "Ancient temple visit",
      "Sunset photography opportunity",
      "Wildlife spotting",
    ],
  },
  {
    day: "Day 3",
    title: "Descent & Return",
    description:
      "Morning sunrise views from summit. Descend back to Nohra Dhar. Drive back to Shimla with memories of the sacred journey.",
    highlights: [
      "Sunrise over the peaks",
      "Leisurely descent",
      "Farewell to the mountains",
    ],
  },
];

const highlights = [
  {
    icon: "temple",
    title: "Sacred Summit",
    description:
      "Visit the historic Churdhar Temple dedicated to Lord Shiva, a major pilgrimage site in Himachal Pradesh",
  },
  {
    icon: "leaf",
    title: "Dense Forests",
    description:
      "Trek through pristine oak, deodar, and pine forests with diverse flora and fauna",
  },
  {
    icon: "camera",
    title: "Panoramic Views",
    description:
      "Enjoy stunning 360° views of Sirmour, Shimla, and Chamba districts from the summit",
  },
  {
    icon: "eye",
    title: "Wildlife",
    description:
      "Spot Himalayan monal, kaleej pheasant, and other rare bird species along the trail",
  },
];

const packingList = [
  {
    category: "Clothing",
    items: [
      "Warm jacket (down/thermal)",
      "Thermal inner wear",
      "Quick-dry trek pants",
      "Trekking t-shirts (2-3)",
      "Warm cap and gloves",
      "Rain jacket/poncho",
    ],
  },
  {
    category: "Footwear",
    items: [
      "Sturdy trekking shoes (broken-in)",
      "Extra pair of socks (wool)",
      "Camp sandals/slippers",
    ],
  },
  {
    category: "Essentials",
    items: [
      "Sunscreen (SPF 50+)",
      "Sunglasses",
      "Lip balm",
      "Headlamp/flashlight",
      "Power bank",
      "Water bottles (2L)",
      "Energy bars/snacks",
    ],
  },
  {
    category: "Medical",
    items: [
      "Personal medications",
      "Basic first aid kit",
      "Altitude sickness medication",
      "Blister treatment",
    ],
  },
];

const fitness = [
  "Ability to walk 6-8 hours per day",
  "Good cardiovascular endurance",
  "No serious medical conditions",
];

const seasons = [
  {
    title: "Summer (June - September)",
    text: "Ideal time with clear skies, pleasant weather, and lush green forests. Perfect for first-time trekkers.",
  },
  {
    title: "Autumn (October - Early November)",
    text: "Crisp weather with clear views. Great for photography as the forests turn golden.",
  },
];

const faqs = [
  {
    question: "How difficult is the Churdhar trek?",
    answer:
      "Moderate. It is suitable for beginners with basic fitness. The trail has some steep sections but is well-defined. Prior trekking experience is not required but recommended.",
  },
  {
    question: "What is the best time for the Churdhar trek?",
    answer:
      "Late June to early October. Summer (June - September) brings clear skies and lush green forests, while autumn (October - early November) offers crisp weather and golden forests.",
  },
  {
    question: "What fitness level do I need?",
    answer:
      "You should be able to walk 6-8 hours per day, have good cardiovascular endurance and no serious medical conditions.",
  },
  {
    question: "Can you customise the trek for a group?",
    answer:
      "Yes. Our experienced local guides can arrange customised itineraries for groups. Message us on WhatsApp with your dates and group size.",
  },
];

const otherTreks = [
  { name: "Buran Pass Trek", href: "/treks/buran-pass-trek", duration: "4-5 Days" },
  { name: "Rupin Pass Trek", href: "/treks/rupin-pass-trek", duration: "7-8 Days" },
  { name: "Shali Tibba Trek", href: "#", duration: "2-3 Days" },
];

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "insurance", label: "Insurance" },
  { id: "plan", label: "Day-wise plan" },
  { id: "highlights", label: "Highlights" },
  { id: "pack", label: "What to pack" },
  { id: "faqs", label: "FAQs" },
];


export default function ChurdharTrekPage() {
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
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [leadError, setLeadError] = useState("");
  const [showShareMenu, setShowShareMenu] = useState(false);
  const shareMenuRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (shareMenuRef.current && !shareMenuRef.current.contains(event.target as Node)) {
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
    const title = "Churdhar Trek - Shimla";
    const text = "A sacred journey to the highest peak in Outer Himalayas";

    let shareUrl = "";

    switch (platform) {
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(`${title}\n${text}\n${url}`)}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`${title} - ${text}`)}&url=${encodeURIComponent(url)}`;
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

  const allOpen = openDays.length === itinerary.length;

  const toggleDay = (i: number) =>
    setOpenDays((prev) =>
      prev.includes(i) ? prev.filter((d) => d !== i) : [...prev, i]
    );

  const baseMessage =
    "Hi Maya Tour and Travel, I want details and availability for the Churdhar Trek.";
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    baseMessage
  )}`;

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLeadStatus("sending");
    setLeadError("");

    try {
      await submitLead("churdhar-trek", {
        trek: "Churdhar Trek",
        name: form.name.trim(),
        phone: form.phone.trim(),
        date: form.date,
        people: form.people,
        city: form.city.trim(),
        website: String(formData.get("website") ?? ""),
      });
      setForm({ name: "", phone: "", date: "", people: "", city: "" });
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
          if (entry.isIntersecting) setActiveTab(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    tabs.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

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
        <div  className="bg-gradient-to-r from-[#194739] to-[#194739] text-white shadow-lg">
          <div className="mx-auto max-w-[1300px] px-4 py-4 sm:px-6 lg:px-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-[#C9A84C]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <div>
                  <div className="text-xs text-blue-200">Himachal Pradesh</div>
                  <div className="text-sm font-bold">Churdhar Trek - Shimla</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>2-3 Days</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-xs sm:text-sm">
                  From <span className="font-bold text-[#C9A84C]">₹100</span> / person per day
                </div>
                <a
                  href="#enquiry"
                  className="rounded-full bg-[#C9A84C] px-5 py-2 text-xs font-bold text-[#10241f] hover:bg-[#d8bb6a] transition-all hover:scale-105 shadow-md"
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
            className="flex flex-wrap items-center gap-1.5 text-xs text-gray-500 mb-4"
          >
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <span>/</span>
            <Link href="/treks" className="hover:text-blue-600">
              Treks
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-700">Churdhar Trek</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="rounded-full bg-gradient-to-r from-green-50 to-green-100 text-green-700 px-4 py-1.5 text-xs font-bold border border-green-200 shadow-sm flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              CUSTOMIZABLE
            </span>
            <span className="rounded-full bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 px-4 py-1.5 text-xs font-bold border border-blue-200 shadow-sm flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              2-3 Days
            </span>
            <span className="rounded-full bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-700 px-4 py-1.5 text-xs font-bold border border-yellow-200 shadow-sm flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              4.8 (120+ Reviews)
            </span>
            <span className="rounded-full bg-gradient-to-r from-purple-50 to-purple-100 text-purple-700 px-4 py-1.5 text-xs font-bold border border-purple-200 shadow-sm flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified Trek
            </span>
          </div>
          <div className="flex items-start justify-between gap-4 mb-3">
            <h1 className="text-2xl sm:text-3xl md:text-3xl font-bold text-gray-900 leading-tight">
              Churdhar Trek - Shimla
            </h1>
            <div className="relative">
              <button
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition border border-gray-300 rounded-full px-3 py-1.5 text-xs bg-white hover:border-blue-400"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
              {showShareMenu && (
                <div ref={shareMenuRef} className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                  <button
                    onClick={() => handleShare("whatsapp")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-green-50 transition"
                  >
                    <svg className="h-5 w-5 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp
                  </button>
                  <button
                    onClick={() => handleShare("facebook")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 transition"
                  >
                    <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </button>
                  <button
                    onClick={() => handleShare("twitter")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-sky-50 transition"
                  >
                    <svg className="h-5 w-5 text-sky-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                    Twitter
                  </button>
                  <button
                    onClick={() => handleShare("copy")}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition border-t border-gray-200"
                  >
                    <svg className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy Link
                  </button>
                </div>
              )}
            </div>
          </div>
          <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
            A sacred journey to the highest peak in Outer Himalayas, offering stunning 360° views of Sirmour, Shimla, and Chamba districts.
          </p>
          <div className="grid h-[240px] grid-cols-1 grid-rows-1 gap-3 sm:h-[300px] md:grid-cols-[1fr_1.7fr_1fr] lg:h-[380px]">
            <div className="hidden min-h-0 grid-rows-2 gap-3 md:grid">
              <div className="relative min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] group shadow-md hover:shadow-xl transition-all duration-300">
                <img
                  src={gallery.leftTop}
                  alt="Himalayan peaks near Churdhar"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="relative min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] group shadow-md hover:shadow-xl transition-all duration-300">
                <img
                  src={gallery.leftBottom}
                  alt="Mountain valley landscape"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
            <div className="relative min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] group shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src={gallery.main}
                alt="Churdhar Peak Summit"
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                  Main View
                </span>
              </div>
            </div>
            <div className="relative hidden min-h-0 overflow-hidden rounded-xl bg-[#e8ece7] md:block group shadow-md hover:shadow-xl transition-all duration-300">
              <img
                src={gallery.right}
                alt="Himachal mountain scenery"
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </section>
        <div className="mx-auto grid max-w-[1300px] gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-0">
          <div className="min-w-0">
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-[#55655c]">
              <p>
                The Churdhar trek takes you to the summit of Churdhar Peak (3,647
                m), the highest peak in the Outer Himalayas of Himachal Pradesh.
                Located in the Sirmour district, this trek is a perfect blend of
                spiritual significance and natural beauty.
              </p>
              <p>
                The trail winds through dense oak, deodar, and pine forests,
                offering a serene escape into nature. At the summit stands the
                historic Churdhar Temple, dedicated to Lord Shiva, drawing
                devotees and trekkers alike.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-y border-[#e7ebe6] py-6 sm:grid-cols-3">
              {trekDetails.map((d) => (
                <div key={d.label} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                    <Icon name={d.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#78837d]">{d.label}</p>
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
                    ₹300
                  </p>

                  <p className="text-xs text-[#78837d]">
                    Per Person
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#ead9a6] pt-4 text-xs">
                <span className="rounded-full bg-white px-3 py-2 font-semibold text-[#153f32]">
                  Trek Distance: ~18 km round trip
                </span>

                <span className="rounded-full bg-white px-3 py-2 font-semibold text-[#8a6a28]">
                  Up to 25 km - ₹300/person
                </span>
              </div>

              <p className="mt-3 text-[11px] leading-5 text-[#78837d]">
                Insurance coverage and benefits are subject to the
                applicable insurance policy and terms.
              </p>
            </section>

            <section id="overview" className="scroll-mt-40 pt-8">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                Trip overview
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#55655c]">
                The panoramic views from the top encompass the Sirmour, Shimla,
                and Chamba districts, making it a photographer&apos;s paradise.
                Whether you&apos;re seeking spiritual solace or adventure, the
                Churdhar trek offers an unforgettable experience in the heart of
                the Himalayas.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {overviewTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[#e3e7e2] bg-white px-3 py-1.5 text-xs font-medium text-[#3d4f45]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
            <section id="plan" className="scroll-mt-40 pt-12">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                  Day-wise plan
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setOpenDays(allOpen ? [] : itinerary.map((_, i) => i))
                  }
                  className="text-xs font-semibold text-[var(--accent-text)] hover:underline"
                >
                  {allOpen ? "Collapse all" : "Expand all"}
                </button>
              </div>
              <div className="mt-6 space-y-3">
                {itinerary.map((day, i) => {
                  const isOpen = openDays.includes(i);
                  return (
                    <div
                      key={day.day}
                      className={`relative rounded-xl border transition ${isOpen
                          ? "border-[var(--accent-line)] bg-[var(--accent-soft)]"
                          : "border-[#e3e7e2] bg-white"
                        }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-1.5 top-[22px] hidden h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-white md:block"
                      />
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
                Trek highlights
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {highlights.map((h) => (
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
            <section id="pack" className="scroll-mt-40 pt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                What to pack
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {packingList.map((cat, i) => (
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

            <section className="pt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0f2a20]">
                Difficulty &amp; best time
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#e3e7e2] bg-white p-5">
                  <h3 className="text-[15px] font-semibold text-[#0f2a20]">
                    Difficulty level
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm">
                    <span className="tracking-widest text-[var(--accent)]">
                      ★★★☆☆
                    </span>
                    <span className="font-medium text-[#0f2a20]">Moderate</span>
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#66736b]">
                    Suitable for beginners with basic fitness. The trail has some
                    steep sections but is well-defined. Prior trekking experience
                    is not required but recommended.
                  </p>
                  <p className="mt-4 text-xs font-semibold text-[#0f2a20]">
                    Fitness requirements
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {fitness.map((f) => (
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
                    Best time to visit
                  </h3>
                  <div className="mt-3 space-y-3">
                    {seasons.map((s) => (
                      <div
                        key={s.title}
                        className="rounded-lg bg-[#f6f7f4] p-4"
                      >
                        <p className="text-sm font-semibold text-[#0f2a20]">
                          {s.title}
                        </p>
                        <p className="mt-1.5 text-[13px] leading-6 text-[#66736b]">
                          {s.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
          <aside className="lg:sticky lg:top-[7rem] lg:self-start">
            <div className="rounded-2xl border border-[#e3e7e2] bg-white p-6 shadow-[0_10px_30px_rgba(15,50,32,0.06)]">
              <span className="inline-block rounded-md bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-ink)]">
                Shimla Region
              </span>
              <p className="mt-3 text-2xl font-bold text-[#0f2a20]">
                2-3 days
              </p>
              <p className="mt-1 text-xs text-[#78837d]">
                Churdhar Peak · Moderate trek
              </p>
              <ul className="mt-5 space-y-2.5 text-[13px] text-[#55655c]">
                <li className="flex items-center gap-2.5">
                  <Icon name="mountain" className="h-4 w-4 text-[var(--accent-text)]" />
                  Altitude 3,647 m (11,965 ft)
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="calendar" className="h-4 w-4 text-[var(--accent-text)]" />
                  Late June to Early October
                </li>
                <li className="flex items-center gap-2.5">
                  <Icon name="ruler" className="h-4 w-4 text-[var(--accent-text)]" />
                  ~18 km round trip
                </li>
              </ul>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { icon: "user", title: "Local guides", sub: "Experienced" },
                  { icon: "group", title: "Groups", sub: "Custom plans" },
                  { icon: "shield", title: "Safety", sub: "Mountain-grade" },
                ].map((t) => (
                  <div
                    key={t.title}
                    className="rounded-lg border border-[#e7ebe6] px-2 py-3 text-center"
                  >
                    <Icon
                      name={t.icon}
                      className="mx-auto h-5 w-5 text-[var(--accent-text)]"
                    />
                    <p className="mt-1.5 text-[11px] font-semibold text-[#0f2a20]">
                      {t.title}
                    </p>
                    <p className="text-[10px] text-[#78837d]">{t.sub}</p>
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
              <input className="hidden" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-[#0f2a20]">
                Get the exact plan for your dates
              </h3>
              <label className="mt-4 block text-xs font-medium text-[#55655c]">
                Your name
                <input
                  className={inputClass}
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  pattern="[0-9+() -]{8,20}"
                  required
                />
              </label>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium text-[#55655c]">
                  Trek date
                  <input
                    className={inputClass}
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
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
                  placeholder="e.g. Delhi"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </label>
              <button
                type="submit"
                disabled={leadStatus === "sending"}
                className="mt-5 w-full rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {leadStatus === "sending" ? "Sending enquiry…" : "Send me the plan"}
              </button>
              {leadStatus === "success" ? (
                <p role="status" className="mt-3 text-center text-sm text-[#245744]">
                  Thanks — your enquiry has been sent.
                </p>
              ) : leadStatus === "error" ? (
                <p role="alert" className="mt-3 text-center text-sm text-red-700">
                  {leadError}
                </p>
              ) : (
                <p className="mt-3 text-center text-[11px] leading-5 text-[#78837d]">
                  Your request is emailed to our team. No payment needed to enquire.
                </p>
              )}
            </form>
          </aside>
        </div>
        <section id="faqs" className="scroll-mt-32 bg-[#f6f7f4] px-4 py-16 sm:px-6 lg:px-0">
          <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold text-[var(--accent-text)]">
                FAQs
              </p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-[#0f2a20]">
                Questions about this trek
              </h2>
              <p className="mt-4 max-w-[340px] text-sm leading-7 text-[#66736b]">
                Difficulty, best season, fitness and group plans. Still have a
                question? Our team replies on WhatsApp.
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
              {faqs.map((faq, i) => {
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
                      onClick={() => setOpenFaq(isOpen ? null : i)}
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
                        <Icon name={isOpen ? "x" : "plus"} className="h-3.5 w-3.5" />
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
        <section className="px-4 py-14 sm:px-6 lg:px-0">
          <div className="mx-auto max-w-[1300px]">
            <h2 className="text-xl font-semibold text-[#0f2a20]">
              More treks in Shimla
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {otherTreks.map((trek) => (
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
      <footer aria-label="Site footer" className="border-t border-[#e7e9e2] bg-white">
        <ExploreSection />
      </footer>
    </>
  );
}
