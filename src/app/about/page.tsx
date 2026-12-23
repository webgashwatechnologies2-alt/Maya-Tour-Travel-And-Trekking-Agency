import React from "react";
import SiteHeader from "../components/site-header";
import ExploreSection from "../sections/explore-section";

const FONT_FAMILY = 'Poppins, "Poppins Fallback", sans-serif';

type IconName =
  | "trek"
  | "compass"
  | "camera"
  | "temple"
  | "bolt"
  | "group"
  | "shield"
  | "leaf"
  | "pin"
  | "heart"
  | "check"
  | "chevron"
  | "arrow";

const iconPaths: Record<IconName, React.ReactNode> = {
  trek: <path d="M3 20l6-11 4 6 3-4 5 9H3z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4V8z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  temple: <path d="M3 21h18M5 21V11M19 21V11M3 11l9-6 9 6M9 21v-6h6v6" />,
  bolt: <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />,
  group: (
    <>
      <circle cx="9" cy="8" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5M15 14.5c3 0 6 1.5 6 4.5" />
    </>
  ),
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4" />,
  leaf: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8" />,
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  heart: <path d="M12 20s-8-4.9-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 9c0 6.1-8 11-8 11z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  arrow: <path d="M7 17L17 7M9 7h8v8" />,
};

function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

const features: {
  icon: IconName;
  title: string;
  description: string;
  tags: string[];
}[] = [
    {
      icon: "trek",
      title: "High-Altitude Trekking",
      description:
        "Explore incredible Himalayan trails, from peaceful forest walks to challenging high-altitude mountain adventures.",
      tags: ["Local trail experts", "Safety first", "Scenic routes"],
    },
    {
      icon: "compass",
      title: "Private Destination Tours",
      description:
        "Discover Shimla, Manali, Spiti and beyond through carefully planned journeys tailored to your travel preferences.",
      tags: ["Custom itineraries", "Private trips", "Flexible travel"],
    },
    {
      icon: "camera",
      title: "Photography & Wilderness Retreats",
      description:
        "Experience breathtaking landscapes, peaceful mountain escapes and beautiful locations worth capturing.",
      tags: ["Scenic locations", "Nature experiences", "Slow travel"],
    },
    {
      icon: "temple",
      title: "Spiritual & Heritage Circuits",
      description:
        "Discover ancient monasteries, traditional villages, sacred temples and the cultural heritage of the Himalayas.",
      tags: ["Cultural tours", "Heritage sites", "Local culture"],
    },
    {
      icon: "bolt",
      title: "Himalayan Adventure Sports",
      description:
        "Add excitement to your mountain holiday with outdoor adventures and experiences across spectacular terrain.",
      tags: ["Adventure travel", "Outdoor experiences", "Mountain fun"],
    },
    {
      icon: "group",
      title: "Custom Groups & Corporate Expeditions",
      description:
        "Bring people together through thoughtfully organised group journeys, team outings and private expeditions.",
      tags: ["Group travel", "Private events", "Custom planning"],
    },
  ];

const differences: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "pin",
    title: "Local Transparency",
    description:
      "Honest recommendations, clear communication and practical travel guidance throughout your journey.",
  },
  {
    icon: "leaf",
    title: "100% Local Intelligence",
    description:
      "Our understanding of Himachal helps us introduce you to destinations beyond the usual tourist routes.",
  },
  {
    icon: "shield",
    title: "Mountain-Grade Safety",
    description:
      "Thoughtful planning, suitable itineraries and responsible mountain travel are central to our approach.",
  },
  {
    icon: "compass",
    title: "No Cookie-Cutter Trips",
    description:
      "Every traveller is different. We shape experiences around your interests, schedule and travel preferences.",
  },
  {
    icon: "leaf",
    title: "Leave-No-Trace Ethics",
    description:
      "We encourage mindful travel that respects the natural environment and communities of the Himalayas.",
  },
  {
    icon: "heart",
    title: "Honest Reviews & Trust",
    description:
      "We believe in building lasting relationships through genuine guidance and dependable travel support.",
  },
];

const values = [
  {
    title: "Authentic Mountain Experiences",
    description:
      "We want travellers to experience the real Himalayas through local culture, scenic landscapes and meaningful connections.",
  },
  {
    title: "Thoughtful Travel Planning",
    description:
      "From the first conversation to the final itinerary, we focus on details that make travelling comfortable and memorable.",
  },
  {
    title: "Respect for Nature",
    description:
      "We encourage responsible travel and a deeper appreciation for the fragile mountain environment.",
  },
  {
    title: "Personal Connections",
    description:
      "We believe the best journeys are created through people, shared stories and unforgettable experiences.",
  },
];

const approach = [
  {
    title: "Rooted in Himalayan Hospitality",
    text: "Our connection to Himachal inspires us to introduce travellers to its landscapes, traditions and welcoming mountain communities.",
  },
  {
    title: "Honest Travel Guidance",
    text: "We believe in clear communication, realistic itineraries and helpful guidance when choosing your next destination.",
  },
  {
    title: "Meaningful Journeys",
    text: "From peaceful valleys to exciting mountain roads, we focus on experiences that make every journey memorable.",
  },
  {
    title: "Open for Exploration",
    text: "Whether it is your first visit or another Himalayan adventure, there is always something new to discover.",
  },
];

const destinations = [
  {
    name: "Spiti Valley",
    subtitle: "A land of dramatic landscapes",
    image:
      "/assets/cloned/images/sptvalley.webp",
  },
  {
    name: "Himachal Pradesh",
    subtitle: "Discover the beauty of the mountains",
    image:
      "/assets/cloned/images/shimlahd.webp",
  },
  {
    name: "Manali",
    subtitle: "Where adventure meets nature",
    image:
      "/assets/cloned/images/manaliiamge.webp",
  },
];

const faqs = [
  {
    question: "Explore All 12 Districts of Himachal Pradesh",
    answer:
      "Discover Himachal Pradesh through its diverse mountain destinations, traditional villages, scenic valleys, heritage sites and local experiences. Our team can help you plan journeys based on your preferred destinations.",
  },
  {
    question: "Guided Himalayan Treks – All Levels",
    answer:
      "Explore trekking experiences suited to different interests and experience levels. We can help you understand routes, duration, seasonal conditions and preparation requirements before planning your trek.",
  },
  {
    question: "Getting Travel Experiences from Across India",
    answer:
      "Whether you are travelling solo, with friends, family or a group, we can help you plan a Himachal journey with suitable destinations, accommodation preferences and travel arrangements.",
  },
  {
    question: "Why Choose Maya Tours – Local Expertise & Safety Standards",
    answer:
      "Our focus is on local destination knowledge, thoughtful itinerary planning, transparent communication and responsible mountain travel. We aim to make every journey comfortable and memorable.",
  },
];

function SectionLabel({
  children,
  light = false,
  center = false,
}: {
  children: React.ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-4 flex items-center gap-3 ${center ? "justify-center" : ""
        }`}
    >
      <span className={`h-px w-8 ${light ? "bg-[#d4b45a]" : "bg-[#b8964a]"}`} />
      <span
        className={`text-xs font-medium tracking-wide ${light ? "text-[#d4b45a]" : "text-[#9a7a35]"
          }`}
      >
        {children}
      </span>
    </div>
  );
}

function Pill({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: "green" | "gold" | "neutral";
}) {
  const tones = {
    green: "bg-[#e8f1ec] text-[#2b5a44]",
    gold: "bg-[#f7f0df] text-[#8a6a28]",
    neutral: "bg-[#f1f3ef] text-[#55655c]",
  };
  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

const primaryBtn =
  "inline-flex items-center gap-2 rounded-full bg-[#C9A84C] px-7 py-3.5 text-sm font-semibold text-[#0b2e22] shadow-sm transition hover:bg-[#d8bb6a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        style={{ fontFamily: FONT_FAMILY }}
        className="overflow-hidden bg-[#f6f7f4] text-[#14221c] antialiased"
      >
        <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#07131b] py-8 sm:py-9 lg:min-h-[380px] lg:py-5">
          <img
            src="/assets/cloned/images/bgtreak.webp"
            alt="Majestic Himalayan mountain landscape"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050b13]/85 via-[#050b13]/55 to-[#050b13]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20" />
          <div className="relative z-10 mx-auto w-full max-w-[1356px] px-5 sm:px-8 lg:px-10 mt-30 mb-10">
            <div className="max-w-[850px]">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#d5ae4b] sm:text-xs">
                Our Story · Shimla, Himachal Pradesh
              </p>
              <h1
                className="text-[36px] font-bold leading-[1.05] tracking-[-1px] text-white sm:text-[48px] lg:text-[40px]"
                style={{ fontFamily: 'Poppins, "Poppins Fallback", sans-serif' }}
              >
                We don&apos;t sell trips.
                <br />
                <span className="font-bold italic text-[#d5ae4b]">
                  We author mountain stories.
                </span>
              </h1>
              <p className="mt-5 max-w-[650px] text-[13px] leading-[1.65] text-white/90 sm:text-[14px]">
                Maya Tours is a Shimla-based, locally rooted Himalayan travel company.
                We bring travellers closer to the mountains through thoughtful journeys,
                authentic local experiences and a deep appreciation for the place we call home.
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
              {(
                [
                  {
                    icon: "pin",
                    value: "Shimla",
                    label: "Home base in Himachal",
                  },
                  {
                    icon: "trek",
                    value: "12",
                    label: "Districts we cover",
                  },
                  {
                    icon: "heart",
                    value: "100%",
                    label: "Local intelligence",
                  },
                  {
                    icon: "compass",
                    value: "∞",
                    label: "Stories left to write",
                  },
                ] as { icon: IconName; value: string; label: string }[]
              ).map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-w-[190px] items-center gap-3 rounded-xl border border-white/25 bg-black/30 px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:border-[#d5ae4b]/60 hover:bg-black/45"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d5ae4b]/60 text-[#d5ae4b]">
                    <Icon name={stat.icon} className="h-4 w-4" />
                  </span>

                  <div>
                    <p
                      className="text-[19px] font-bold leading-none text-white"
                      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                    >
                      {stat.value}
                    </p>

                    <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-wide text-white/75">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <SectionLabel>Our story</SectionLabel>
              <h2 className="max-w-[540px] text-3xl font-semibold leading-[1.2] tracking-tight text-[#0f2a20] sm:text-4xl lg:text-[42px]">
                A ridgeline conversation that became a company.
              </h2>
              <div className="mt-7 max-w-[580px] space-y-5 text-[15px] leading-8 text-[#5e6b64]">
                <p>
                  It started with an appreciation for the mountains, the people
                  who call them home and the unforgettable experiences that
                  Himachal Pradesh has to offer.
                </p>
                <p>
                  Maya Tours is a Shimla-based travel and trekking agency
                  dedicated to helping travellers discover the beauty of
                  Himachal Pradesh. From the dramatic landscapes of Spiti
                  Valley to the charming hill towns and peaceful mountain
                  trails, we bring together journeys that celebrate the region.
                </p>
                <p>
                  We believe travel should be personal, thoughtfully planned
                  and connected to the places you visit. Our aim is to make
                  every mountain journey an experience worth remembering.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                <Pill>Local knowledge</Pill>
                <Pill>Thoughtful travel</Pill>
                <Pill>Authentic experiences</Pill>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e6e9e4] bg-[#f8f9f6] p-7 sm:p-9">
              <h3 className="text-lg font-semibold text-[#0f2a20]">
                The Maya approach
              </h3>
              <ul className="mt-6 space-y-6">
                {approach.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f3a2b] text-[#d4b45a]">
                      <Icon name="check" className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-[15px] font-semibold text-[#16372a]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-7 text-[#66736b]">
                        {item.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-[1300px]">
            <div className="mx-auto max-w-[680px] text-center">
              <SectionLabel center>Mountain hospitality</SectionLabel>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0f2a20] sm:text-4xl">
                Built on years of mountain hospitality
              </h2>
              <p className="mt-5 text-[15px] leading-8 text-[#5e6b64]">
                Every journey is an opportunity to experience the warmth,
                character and natural beauty of the Himalayas.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {[
                {
                  img: "/assets/cloned/images/himlyastays.webp",
                  alt: "Mountain lodge surrounded by nature",
                  kicker: "Mountain experiences",
                  title: "The Himalayan Stay",
                  text: "Discover comfortable mountain stays, beautiful natural surroundings and welcoming hospitality as part of your Himalayan journey.",
                  tags: ["Scenic retreats", "Local hospitality", "Mountain escapes"],
                  tone: "green" as const,
                },
                {
                  img: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1000&q=85",
                  alt: "Beautiful boutique mountain accommodation",
                  kicker: "Curated travel",
                  title: "Thoughtful Getaways",
                  text: "Plan a journey that brings together beautiful destinations, comfortable travel and the experiences you value most.",
                  tags: ["Custom journeys", "Personal planning", "Local experiences"],
                  tone: "gold" as const,
                },
              ].map((card) => (
                <article
                  key={card.title}
                  className="overflow-hidden rounded-2xl border border-[#e3e7e2] bg-white shadow-[0_6px_24px_rgba(15,50,35,0.05)]"
                >
                  <div className="relative h-[250px] overflow-hidden">
                    <img
                      src={card.img}
                      alt={card.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071d15]/80 via-[#071d15]/10 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6">
                      <p className="text-xs font-medium text-[#e0c277]">
                        {card.kicker}
                      </p>
                      <h3 className="mt-1 text-2xl font-semibold text-white">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-7">
                    <p className="text-sm leading-7 text-[#5e6b64]">
                      {card.text}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <Pill key={tag} tone={card.tone}>
                          {tag}
                        </Pill>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start gap-6 rounded-2xl bg-[#0b2e22] p-8 text-white sm:flex-row sm:items-center sm:p-10">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#C9A84C]/30 bg-[#C9A84C]/10 text-[#d8bb71]">
                <Icon name="compass" className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-[#d8bb71]">
                  The Maya difference
                </p>
                <h3 className="mt-2 text-xl font-semibold leading-snug">
                  From finding great stays to guiding you through the mountains.
                </h3>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  We bring destinations, travel experiences and thoughtful
                  planning together to help you make the most of your time in
                  Himachal Pradesh.
                </p>
              </div>
              <a
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#C9A84C]/70 px-6 py-3 text-sm font-semibold text-[#e2c779] transition hover:bg-[#C9A84C] hover:text-[#0b2e22]"
              >
                Talk to us
                <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
        <section className="bg-[#08271e] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-[1300px]">
            <div className="text-center">
              <SectionLabel light center>
                What we believe
              </SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Mission &amp; vision
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-white/10 bg-white/[0.06] p-8 sm:p-10">
                <p className="text-sm font-medium text-[#d8bb71]">Our mission</p>
                <h3 className="mt-4 text-2xl font-semibold leading-snug">
                  Making the Himalayas accessible — without making them
                  ordinary.
                </h3>
                <p className="mt-5 text-sm leading-7 text-white/70">
                  Our mission is to make discovering Himachal Pradesh more
                  meaningful through carefully planned journeys, local
                  destination knowledge and memorable mountain experiences.
                </p>
                <ul className="mt-7 grid gap-3 text-sm text-white/85 sm:grid-cols-2">
                  {[
                    "Thoughtful travel planning",
                    "Local destination knowledge",
                    "Authentic experiences",
                    "Responsible exploration",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Icon
                        name="check"
                        className="h-4 w-4 shrink-0 text-[#d8bb71]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-2xl border border-[#5d9b78]/30 bg-[#143d2f] p-8 sm:p-10">
                <p className="text-sm font-medium text-[#8fd0a9]">Our vision</p>
                <h3 className="mt-4 text-2xl font-semibold leading-snug">
                  A Himalayan future where every traveller is also a protector.
                </h3>
                <p className="mt-5 text-sm leading-7 text-white/70">
                  We envision travel that connects people with the mountains
                  while encouraging respect for local communities, traditions
                  and the natural environment.
                </p>
                <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.06] p-5">
                  <p className="text-sm leading-7 text-white/80">
                    We want every journey to leave travellers with beautiful
                    memories and a deeper appreciation for the Himalayas.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-[1300px]">
            <div className="mx-auto max-w-[640px] text-center">
              <SectionLabel center>Our experiences</SectionLabel>
              <h2 className="text-3xl font-semibold tracking-tight text-[#0f2a20] sm:text-4xl">
                Six ways we take you higher
              </h2>
              <p className="mt-5 text-[15px] leading-8 text-[#5e6b64]">
                Discover mountain adventures and carefully planned journeys
                designed around your travel interests.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="group flex flex-col rounded-2xl border border-[#e3e7e2] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c9b77f] hover:shadow-[0_14px_34px_rgba(15,50,32,0.08)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f1ec] text-[#2b6a4b]">
                    <Icon name={feature.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold leading-snug text-[#16372a]">
                    {feature.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#5e6b64]">
                    {feature.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {feature.tags.map((tag) => (
                      <Pill key={tag} tone="neutral">
                        {tag}
                      </Pill>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionLabel>Why choose us</SectionLabel>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0f2a20] sm:text-4xl">
                What sets us genuinely apart
              </h2>
              <p className="mt-5 max-w-[400px] text-[15px] leading-8 text-[#5e6b64]">
                We are committed to creating travel experiences that combine
                local understanding, practical planning and a genuine love for
                the mountains.
              </p>
              <div className="mt-8 flex items-center gap-4 rounded-xl border border-[#e3e7e2] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#143d2f] text-[#d8bb71]">
                  <Icon name="pin" className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#9a7a35]">
                    Our home base
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#173b2d]">
                    Shimla, Himachal Pradesh
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {differences.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#e6e9e4] bg-[#f8f9f6] p-6 transition hover:border-[#c9b77f] hover:bg-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f2ead3] text-[#8a6a28]">
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[15px] font-semibold text-[#193b2d]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#66736b]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-[1300px]">
            <div className="grid items-end gap-6 md:grid-cols-2">
              <div>
                <SectionLabel>Explore our world</SectionLabel>
                <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0f2a20] sm:text-4xl">
                  Born in these valleys, inspired by these ridges
                </h2>
              </div>
              <p className="text-[15px] leading-8 text-[#5e6b64]">
                From beautiful hill towns to remote high-altitude landscapes,
                discover the places that make Himachal Pradesh an unforgettable
                destination.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
              <div className="group relative min-h-[340px] overflow-hidden rounded-2xl">
                <img
                  src="/assets/cloned/images/triund-trek-backpacking.webp"
                  alt="Snow covered Himalayan peaks"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071d15]/85 via-transparent to-transparent" />
                <div className="absolute bottom-7 left-7">
                  <p className="text-xs font-medium text-[#e0c277]">
                    The mountains we love
                  </p>
                  <h3 className="mt-2 text-3xl font-semibold text-white">
                    The Himalayas
                  </h3>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
                {destinations.map((destination) => (
                  <a
                    href="/treks"
                    key={destination.name}
                    className="group relative flex min-h-[120px] items-end overflow-hidden rounded-2xl bg-[#123426] sm:min-h-[160px] md:min-h-0 md:flex-1"
                  >
                    <img
                      src={destination.image}
                      alt={destination.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#071d15]/85 to-transparent" />
                    <div className="relative z-10 p-5">
                      <h3 className="text-lg font-semibold text-white">
                        {destination.name}
                      </h3>
                      <p className="mt-1 text-xs text-white/80">
                        {destination.subtitle}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#08271e] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
            <div>
              <SectionLabel light>Our values</SectionLabel>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                We travel light.
                <br />
                <span className="text-[#e0c277]">We leave lighter.</span>
              </h2>
              <p className="mt-5 max-w-[320px] text-sm leading-7 text-white/65">
                The mountains give us so much. We believe in travelling with
                care, respecting local culture and protecting the places we
                explore.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="rounded-xl border border-white/10 bg-white/[0.06] p-6"
                >
                  <span className="block h-0.5 w-8 bg-[#d4b45a]" />
                  <h3 className="mt-4 text-[15px] font-semibold">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/65">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="relative mx-auto max-w-[1000px] overflow-hidden rounded-3xl border border-[#e3e7e2] bg-white px-6 py-16 text-center shadow-[0_10px_40px_rgba(15,50,32,0.07)] sm:px-12 sm:py-20">
            <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#143d2f] text-[#d8bb71]">
              <Icon name="compass" className="h-7 w-7" />
            </div>
            <div className="mt-6">
              <SectionLabel center>Your next chapter</SectionLabel>
            </div>
            <h2 className="relative mx-auto max-w-[660px] text-3xl font-semibold leading-tight tracking-tight text-[#0f2a20] sm:text-4xl">
              Your Himalayan story begins with a single message.
            </h2>
            <p className="relative mx-auto mt-5 max-w-[520px] text-[15px] leading-8 text-[#5e6b64]">
              Tell us what inspires you. Whether it is a peaceful escape, a
              scenic road trip or a mountain adventure, let&apos;s start
              planning something memorable.
            </p>
            <div className="relative mt-9 flex flex-wrap justify-center gap-4">
              <a href="/contact" className={primaryBtn}>
                Plan my expedition
                <Icon name="arrow" className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/919805607017?text=Hi%20Maya%20Tours%2C%20I%20would%20like%20to%20plan%20a%20Himalayan%20trip."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-[#d5ddd5] px-7 py-3.5 text-sm font-semibold text-[#173d31] transition hover:border-[#C9A84C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2"
              >
                WhatsApp our team
              </a>
            </div>
            <div className="relative mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-[#edf0ec] pt-7 text-sm text-[#66736b]">
              <span className="inline-flex items-center gap-2">
                <Icon name="pin" className="h-4 w-4 text-[#b8964a]" />
                Shimla, Himachal Pradesh
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="compass" className="h-4 w-4 text-[#b8964a]" />
                Thoughtful journeys
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="trek" className="h-4 w-4 text-[#b8964a]" />
                Mountain experiences
              </span>
            </div>
          </div>
        </section>
        <section className="bg-[#fbf7ee] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-[860px]">
            <div className="text-center">
              <SectionLabel center>Discover Himachal</SectionLabel>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#0f2a20] sm:text-3xl">
                India&apos;s best travel experiences for Himachal Pradesh
              </h2>
              <p className="mx-auto mt-5 max-w-[600px] text-[15px] leading-8 text-[#5e6b64]">
                Learn more about exploring Himachal, planning your journey and
                discovering its incredible mountain destinations.
              </p>
            </div>
            <div className="mt-11 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[#ece5d5] bg-white px-6 py-5 transition open:shadow-[0_6px_20px_rgba(15,50,32,0.05)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-[#18382a] marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <Icon
                      name="chevron"
                      className="h-5 w-5 shrink-0 text-[#b38c3c] transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-4 border-t border-[#f0eee7] pt-4 text-sm leading-7 text-[#5e6b64]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ExploreSection />
    </>
  );
}