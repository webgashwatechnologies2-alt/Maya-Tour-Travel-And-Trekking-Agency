
import Icon15 from "../svgs/svg-icon15";
import Icon16 from "../svgs/svg-icon16";
import FeatureCard2 from "../components/feature-card2";
import { features as featuresContent } from "../content";

export default function FeatureGridSection({
  features = featuresContent,
} = {}) {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#102f27] py-16 sm:py-20 lg:py-28"
      aria-labelledby="honeymoon-title"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#d7b25d]/[0.07] blur-[120px]" />
        <div className="absolute -bottom-48 -right-40 h-[550px] w-[550px] rounded-full bg-[#6d9a78]/[0.10] blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />
      </div>
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:gap-16 lg:pb-14">
          <div className="max-w-4xl">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d7b25d]/40 bg-[#d7b25d]/10 text-[#d7b25d]">
                <Icon15 />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#e2c77f] sm:text-xs">
                Ultimate Honeymoon Collection 2026
              </span>
            </div>
            <h2
              id="honeymoon-title"
              data-component="heading"
              className="mt-3 font-body text-2xl font-semibold leading-tight text-[white] sm:text-3xl lg:text-4xl"
            >
              Misty valleys. Quiet moments. Beautiful beginnings.
            </h2>
          </div>
          <div className="max-w-md lg:justify-self-end lg:pb-2">
            <div className="mb-5 h-px w-14 bg-[#d7b25d]" />
            <p className="text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              Some journeys are more than just destinations. Discover intimate
              mountain escapes, private candlelit dinners and peaceful
              riverside stays, thoughtfully designed for two.
            </p>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d7b25d]">
              Made for moments that matter
            </p>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {features.map((item) => (
            <div
              key={item.title}
              className="min-w-0 transition-transform duration-500 hover:-translate-y-1"
            >
              <FeatureCard2 d={item} />
            </div>
          ))}
        </div>
        <div className="relative mt-12 overflow-hidden rounded-2xl border border-[#d7b25d]/25 bg-white/[0.045] px-6 py-7 backdrop-blur-sm sm:mt-16 sm:px-9 sm:py-9">
          <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full bg-[#d7b25d]/[0.07] blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-7 bg-[#d7b25d]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#d7b25d]">
                  Your story, your journey
                </span>
              </div>
              <h3 className="font-body text-xl font-semibold text-white sm:text-2xl">
                Every love story deserves a beautiful escape.
              </h3>
              <p className="mt-2 text-xs leading-6 text-white/50 sm:text-sm">
                Custom itineraries, meaningful experiences and unforgettable
                moments crafted around you.
              </p>
            </div>
            <a
              href="#honeymoon-title"
              data-component="button"
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-4 rounded-full bg-[#d7b25d] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#153f32] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl sm:px-8"
            >
              Explore Honeymoon Collection
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <Icon16 />
              </span>
            </a>
          </div>
        </div>
        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/35">
            Thoughtfully curated escapes for two
          </p>
          <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/35">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d7b25d]" />
            Custom itineraries crafted around your pace
          </div>
        </div>
      </div>
    </section>
  );
}
