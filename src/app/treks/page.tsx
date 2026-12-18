import type { Metadata } from "next";
import ExploreSection from "../sections/explore-section";
import SiteHeader from "../components/site-header";
import { trekImages, treks } from "./trek-data";
import TrekCollection, { type TrekCard } from "./trek-collection";

export const metadata: Metadata = {
  title: "Himachal Treks | Explore Himalayan Trails | Maya Tours",
  description:
    "Explore guided treks across Shimla, Kinnaur, Spiti, Kullu, Chamba, Dhauladhar, and Lahaul with Maya Tours.",
};

const trekCards: TrekCard[] = [
  {
    slug: "churdhar-trek",
    name: "Churdhar Trek",
    region: "Shimla",
    duration: "2-3 Days",
    difficulty: "Moderate",
    altitude: "3,647 m",
    bestTime: "Late June to Early October",
    features: [
      { icon: "mountain", title: "Churdhar Peak" },
      { icon: "temple", title: "Churdhar Temple" },
      { icon: "leaf", title: "Oak & Deodar Forests" },
    ],
    price: "₹4,999",
    description:
      "Walk through oak and deodar forests to a sacred summit with wide Himalayan views.",
    image: "/assets/cloned/images/churdhar.webp",
  },
  ...Object.entries(treks).map(([slug, trek]) => ({
    slug,
    name: trek.name,
    region: trek.region,
    duration: trek.duration,
    difficulty: trek.difficulty,
    altitude: trek.altitude.split(" (")[0],
    bestTime: trek.bestTime,
    features: trek.highlights.slice(0, 3).map(({ icon, title }) => ({ icon, title })),
    price: trek.price || "Ask for price",
    description: trek.description,
    image: trekImages[slug]?.main || "/assets/cloned/images/treakkingslider.jpg",
  })),
];

export default function TreksPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="font-body bg-[#f7f1e7] text-[#173329]">
        <section className="relative isolate flex min-h-[440px] items-end overflow-hidden px-5 pb-14 pt-36 sm:min-h-[500px] sm:px-8 sm:pb-16 lg:min-h-[560px] lg:px-12">
          <img
            src="/assets/cloned/images/treakkingslider.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b211d]/85 via-[#102b24]/55 to-[#102b24]/15" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b211d]/55 via-transparent to-[#0b211d]/10" />
          <div className="mx-auto w-full max-w-[1500px]">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium text-white/70">
              <a href="/" className="transition hover:text-white">Home</a>
              <span className="mx-2 text-[#dfbd70]">/</span>
              <span className="text-white">Treks</span>
            </nav>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#e7c576] sm:text-xs">
              Guided Himalayan trails
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-4xl">
              Walk where roads end and mountains begin.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
              Find your next trail among high passes, alpine lakes, forest paths, and sacred summits across Himachal Pradesh.
            </p>
            <a
              href="#trek-list"
              className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-[#d2b15f] px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#173329] transition hover:-translate-y-0.5 hover:bg-[#e2c779]"
            >
              Explore all treks <span className="ml-2" aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <TrekCollection treks={trekCards} />
      </main>
      <footer aria-label="Site footer" className="border-t border-[#e7e9e2] bg-white">
        <ExploreSection />
      </footer>
    </>
  );
}
