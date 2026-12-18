"use client";

import { useEffect, useState } from "react";
import SiteHeader from "../components/site-header";
import ExploreSection from "../sections/explore-section";

type GalleryImage = {
  title: string;
  location: string;
  category: string;
  image: string;
  description: string;
};

const galleryImages: GalleryImage[] = [
  {
    title: "Spiti Valley Road Trip",
    location: "Spiti Valley",
    category: "Road Trips",
    image: "/assets/cloned/images/spiti-valleyroadtrip.webp",
    description: "Follow winding high-altitude roads through stark, open mountain country.",
  },
  {
    title: "Himalayan Trekking Adventure",
    location: "Himachal Pradesh",
    category: "Treks",
    image: "/assets/cloned/images/treaks.webp",
    description: "A trail through the quiet scale and changing light of the Himalayas.",
  },
  {
    title: "Shimla in Winter",
    location: "Shimla",
    category: "Destinations",
    image: "/assets/cloned/images/shimlasnow.webp",
    description: "Snow settles over the rooftops and forested ridges around Shimla.",
  },
  {
    title: "Manali Mountain Retreat",
    location: "Manali",
    category: "Destinations",
    image: "/assets/cloned/images/manaliiamge.webp",
    description: "A mountain town framed by forest, river, and high peaks.",
  },
  {
    title: "Triund Trail",
    location: "Dharamshala",
    category: "Treks",
    image: "/assets/cloned/images/triund-trek-backpacking.webp",
    description: "A memorable climb toward wide views of the Dhauladhar range.",
  },
  {
    title: "Chamba Valley",
    location: "Chamba",
    category: "Landscapes",
    image: "/assets/cloned/images/chamba-valley.webp",
    description: "Green slopes and a winding valley reveal Chamba's slower rhythm.",
  },
  {
    title: "Spiti Valley Exploration",
    location: "Spiti",
    category: "Road Trips",
    image: "/assets/cloned/images/sptvalley.webp",
    description: "Discover the quiet villages and broad mountain horizons of Spiti.",
  },
  {
    title: "Pin Parvati Pass",
    location: "Kullu-Manali",
    category: "Treks",
    image: "/assets/cloned/images/pinpvt.webp",
    description: "A high mountain route surrounded by rugged, dramatic terrain.",
  },
  {
    title: "A Stay in the Mountains",
    location: "Himachal Pradesh",
    category: "Accommodation",
    image: "/assets/cloned/images/himlyastays.webp",
    description: "Find a welcoming base for slow mornings and mountain air.",
  },
  {
    title: "Kinnaur Kailash Trail",
    location: "Kinnaur",
    category: "Treks",
    image: "/assets/cloned/images/Kailash-Trek.webp",
    description: "A challenging trail through the striking landscape of Kinnaur.",
  },
  {
    title: "Indrahar Pass",
    location: "Dhauladhar",
    category: "Treks",
    image: "/assets/cloned/images/Indrahar-Trekking.webp",
    description: "Follow the ridge into the high country above Dharamshala.",
  },
  {
    title: "Himachal from Above",
    location: "Himachal Pradesh",
    category: "Landscapes",
    image: "/assets/cloned/images/himachal3.webp",
    description: "A sweeping view across the valleys and peaks of Himachal.",
  },
  {
    title: "Buran Ghati",
    location: "Shimla District",
    category: "Treks",
    image: "/assets/cloned/images/Buran-Ghati-Trek.webp",
    description: "A mountain pass adventure among forests, meadows, and snow.",
  },
  {
    title: "Bir Billing Flight",
    location: "Bir Billing",
    category: "Adventure",
    image: "/assets/cloned/images/birbillingnew.webp",
    description: "See the Kangra Valley from a new perspective above the hills.",
  },
  {
    title: "A Camp Beneath the Peaks",
    location: "Himachal Pradesh",
    category: "Accommodation",
    image: "/assets/cloned/images/Camping.webp",
    description: "Settle in beneath the trees and wake to fresh mountain air.",
  },
  {
    title: "Kalpa and the Kinnaur Range",
    location: "Kalpa",
    category: "Destinations",
    image: "/assets/cloned/images/Kalpa-Himachal-Pradesh.webp",
    description: "Village life and Himalayan peaks share the same horizon.",
  },
  {
    title: "A Romantic Himalayan Escape",
    location: "Manali",
    category: "Accommodation",
    image: "/assets/cloned/images/Honeymoon-Cover-image.webp",
    description: "A quiet mountain stay made for unhurried time together.",
  },
  {
    title: "Tirthan Valley",
    location: "Tirthan",
    category: "Landscapes",
    image: "/assets/cloned/images/ttvalley.webp",
    description: "Riverside calm, forest paths, and green valley scenery.",
  },
  {
    title: "Flavours of Himachal",
    location: "Himachal Pradesh",
    category: "Culture",
    image: "/assets/cloned/images/Food.webp",
    description: "Discover local food traditions and the people behind them.",
  },
  {
    title: "A Family Mountain Holiday",
    location: "Himachal Pradesh",
    category: "Destinations",
    image: "/assets/cloned/images/Family1.webp",
    description: "Easy-going days with room to explore together outdoors.",
  },
  {
    title: "Festivals and Local Traditions",
    location: "Kullu",
    category: "Culture",
    image: "/assets/cloned/images/4e978f6e7d62.webp",
    description: "Colour, music, and traditions bring the mountain towns alive.",
  },
  {
    title: "Ride into the Mountains",
    location: "Himachal Pradesh",
    category: "Road Trips",
    image: "/assets/cloned/images/motorbike.webp",
    description: "Take the long way through changing landscapes and high passes.",
  },
  {
    title: "Last Light on the Peaks",
    location: "Himachal Pradesh",
    category: "Landscapes",
    image: "/assets/cloned/images/sunset.jpg",
    description: "Evening light turns the mountain ridges gold and rose.",
  },
  {
    title: "A Clear Night in Spiti",
    location: "Spiti Valley",
    category: "Landscapes",
    image: "/assets/cloned/images/Milky.jpg",
    description: "Look up to a remarkable night sky far from city lights.",
  },
  {
    title: "Summer Meadows of Triund",
    location: "Dharamshala",
    category: "Treks",
    image: "/assets/cloned/images/Triund1.webp",
    description: "A green-season view from one of Himachal's favourite trails.",
  },
  {
    title: "Yulla Kanda",
    location: "Kinnaur",
    category: "Treks",
    image: "/assets/cloned/images/Yulla1.webp",
    description: "A high-altitude lake journey through remote Kinnaur.",
  },
  {
    title: "The Road to Spiti",
    location: "Spiti Valley",
    category: "Road Trips",
    image: "/assets/cloned/images/sptroadtrip.webp",
    description: "A winding route through stark cliffs and wide mountain valleys.",
  },
  {
    title: "Village Life in the Himalayas",
    location: "Himachal Pradesh",
    category: "Culture",
    image: "/assets/cloned/images/Kalpa-Himachal-Pradesh.webp",
    description: "Take time to appreciate the craft and character of mountain villages.",
  },
];

const categories = [
  "All Moments",
  "Treks",
  "Road Trips",
  "Destinations",
  "Landscapes",
  "Accommodation",
  "Adventure",
  "Culture",
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Moments");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedImage]);

  const query = searchTerm.trim().toLowerCase();
  const filteredImages = galleryImages.filter((image) => {
    const matchesCategory =
      selectedCategory === "All Moments" || image.category === selectedCategory;
    const matchesSearch =
      !query ||
      `${image.title} ${image.location} ${image.category} ${image.description}`
        .toLowerCase()
        .includes(query);

    return matchesCategory && matchesSearch;
  });

  const locationCount = new Set(galleryImages.map((image) => image.location)).size;

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="bg-[#f8f8f6] text-[#122b24]">
        <section className="relative isolate flex min-h-[420px] items-center overflow-hidden px-5 pb-20 pt-32 text-center sm:px-8 lg:min-h-[470px]">
          <img
            src="/assets/cloned/images/heorbaner3.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#071b1a]/75 via-[#10241f]/75 to-[#10241f]/90" />

          <div className="mx-auto w-full max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-xs font-medium text-white/70">
              <a href="/" className="transition hover:text-white">Home</a>
              <span className="mx-2 text-[#d7b25d]">/</span>
              <span className="text-[#e7b45b]">Gallery</span>
            </nav>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.24em] text-[#e7b45b]">
              A window into the Himalayas
            </p>
            <h1 className="mx-auto max-w-3xl font-body text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-3xl">
              Mountain moments, made to last
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7">
              From high trails and quiet villages to warm stays and winding roads, explore
              the places and experiences that make Himachal unforgettable.
            </p>

            <div className="mx-auto mt-8 grid max-w-xl grid-cols-3 overflow-hidden rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-md">
              <div className="px-3 py-4">
                <p className="text-xl font-bold sm:text-2xl">{galleryImages.length}</p>
                <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-wider text-white/70 sm:text-xs">
                  Photo moments
                </p>
              </div>
              <div className="border-x border-white/15 px-3 py-4">
                <p className="text-xl font-bold sm:text-2xl">{categories.length - 1}</p>
                <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-wider text-white/70 sm:text-xs">
                  Ways to explore
                </p>
              </div>
              <div className="px-3 py-4">
                <p className="text-xl font-bold sm:text-2xl">{locationCount}</p>
                <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-wider text-white/70 sm:text-xs">
                  Places featured
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#e8e9e6] bg-white p-4 shadow-[0_16px_45px_rgba(16,36,31,0.12)] sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#e8e9e6] bg-[#fbfbfa] px-4 py-3">
                <svg aria-hidden="true" className="h-4 w-4 shrink-0 text-[#738078]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="11" cy="11" r="7" strokeWidth="1.8" />
                  <path d="m16 16 4 4" strokeLinecap="round" strokeWidth="1.8" />
                </svg>
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search a place, trek, or experience"
                  aria-label="Search gallery"
                  className="w-full bg-transparent text-sm text-[#173f32] outline-none placeholder:text-[#8b9690]"
                />
              </label>
              <p aria-live="polite" className="text-xs font-medium text-[#68746e] lg:shrink-0">
                Showing <span className="font-bold text-[#173f32]">{filteredImages.length}</span> of {galleryImages.length} moments
              </p>
            </div>

            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-[#bd8732] bg-[#bd8732] text-white shadow-sm"
                        : "border-[#e5e8e4] bg-[#f7f8f6] text-[#47574f] hover:border-[#bd8732] hover:text-[#173f32]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-7 mt-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[#bd8732]">
                The Maya Tours Gallery
              </p>
              <h2 className="mt-2 font-body text-2xl font-bold text-[#142b24] sm:text-3xl">
                Find your kind of mountain escape
              </h2>
            </div>
            <p className="text-sm text-[#68746e]">
              Real places. Unforgettable Himalayan days.
            </p>
          </div>

          {filteredImages.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredImages.map((image, index) => (
                <article
                  key={image.title}
                  className="group overflow-hidden rounded-2xl border border-[#e9ebe7] bg-white shadow-[0_5px_18px_rgba(21,46,36,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(21,46,36,0.14)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e8ece8]">
                    <img
                      src={image.image}
                      alt={`${image.title}, ${image.location}`}
                      loading={index < 8 ? "eager" : "lazy"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#091913]/65 via-transparent to-[#091913]/15" />
                    <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-[#10241f]/55 px-3 py-1 text-[0.55rem] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                      {image.category}
                    </span>
                    <span className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold text-white">
                      <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" strokeWidth="1.8" />
                        <circle cx="12" cy="10" r="2.5" strokeWidth="1.8" />
                      </svg>
                      {image.location}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="line-clamp-1 font-body text-base font-bold text-[#173f32]">
                      {image.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-[#6f7a73]">
                      {image.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#edf0ec] pt-3">
                      <span className="text-[0.6rem] font-semibold uppercase tracking-wider text-[#89938d]">
                        Maya Tours · Himachal
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedImage(image)}
                        aria-label={`View details for ${image.title}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1c5682] transition hover:text-[#bd8732]"
                      >
                        View Details
                        <svg aria-hidden="true" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#d6ddd7] bg-white px-6 py-16 text-center">
              <p className="font-body text-lg font-bold text-[#173f32]">No moments match that search</p>
              <p className="mt-2 text-sm text-[#68746e]">Try another place or choose a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Moments");
                }}
                className="mt-5 rounded-full bg-[#173f32] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#bd8732]"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="mt-20 bg-[#fffaf2] px-5 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex rounded-full bg-[#bd8732]/10 px-4 py-2 text-[0.6rem] font-bold uppercase tracking-[0.17em] text-[#a66c1e]">
                Made for real journeys
              </span>
              <h2 className="mt-4 font-body text-2xl font-bold text-[#142b24] sm:text-3xl">
                Why travelers love exploring with us
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#68746e]">
                The best memories come from thoughtful planning and time spent in the right places.
              </p>
            </div>

            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "Local knowledge",
                  description: "Discover mountain routes and places with guidance from people who know Himachal.",
                  icon: (
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="8" strokeWidth="1.8" />
                      <circle cx="12" cy="12" r="2" strokeWidth="1.8" />
                      <path d="M12 2v3m0 14v3M2 12h3m14 0h3" strokeWidth="1.8" />
                    </svg>
                  ),
                  color: "bg-[#f28b3c]",
                },
                {
                  title: "Journeys made for you",
                  description: "Build an itinerary around your interests, travel dates, and preferred pace.",
                  icon: (
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                    </svg>
                  ),
                  color: "bg-[#3979d8]",
                },
                {
                  title: "Support along the way",
                  description: "Get practical help with planning the details of your Himalayan escape.",
                  icon: (
                    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z" strokeLinejoin="round" strokeWidth="1.8" />
                    </svg>
                  ),
                  color: "bg-[#13a985]",
                },
              ].map((item) => (
                <article key={item.title} className="rounded-2xl border border-[#f0e9dd] bg-white p-6 shadow-[0_5px_18px_rgba(21,46,36,0.04)]">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white ${item.color}`}>
                    {item.icon}
                  </span>
                  <h3 className="mt-5 font-body text-base font-bold text-[#173f32]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#68746e]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-14 sm:px-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 rounded-3xl bg-[#163d32] p-8 text-center text-white sm:flex-row sm:p-10 sm:text-left">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e7b45b]">Your next story starts here</p>
              <h2 className="mt-2 font-body text-2xl font-bold">Ready to make your own mountain memories?</h2>
            </div>
            <a href="/contact" className="shrink-0 rounded-full bg-[#bd8732] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#173f32]">
              Plan Your Trip
            </a>
          </div>
        </section>
      </main>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#071b17]/85 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedImage(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-dialog-title"
            className="relative grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-[1.3fr_1fr]"
          >
            <img
              src={selectedImage.image}
              alt={`${selectedImage.title}, ${selectedImage.location}`}
              className="max-h-[70vh] min-h-64 w-full object-cover md:h-full md:max-h-[80vh]"
            />
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.17em] text-[#bd8732]">{selectedImage.category}</span>
              <h2 id="gallery-dialog-title" className="mt-3 font-body text-2xl font-bold text-[#173f32]">
                {selectedImage.title}
              </h2>
              <p className="mt-2 text-sm font-semibold text-[#68746e]">{selectedImage.location}</p>
              <p className="mt-5 text-sm leading-6 text-[#68746e]">{selectedImage.description}</p>
              <a href="/contact" className="mt-7 inline-flex w-fit rounded-full bg-[#173f32] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#bd8732]">
                Plan a similar trip
              </a>
            </div>
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image details"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-xl text-[#173f32] shadow transition hover:bg-[#bd8732] hover:text-white"
            >
              <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <ExploreSection />
    </>
  );
}
