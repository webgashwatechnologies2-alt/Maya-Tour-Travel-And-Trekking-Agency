"use client";

import { useEffect, useState } from "react";
import Icon4 from "../svgs/svg-icon4";
import Icon5 from "../svgs/svg-icon5";
import Icon6 from "../svgs/svg-icon6";
import Icon7 from "../svgs/svg-icon7";
import Icon8 from "../svgs/svg-icon8";

const slides = [
  {
    image: "/assets/cloned/images/c4712b4033ee.webp",
    width: 1536,
    height: 1024,
    title: "Thrilling Alpine Adventures",
    description:
      "From skiing down pristine winter slopes to ATV rides in the summer. Solang Valley offers year-round adrenaline-pumping activities for adventure enthusiasts of all ages.",
  },
  {
    image: "/assets/cloned/images/treakkingslider.jpg",
    width: 1536,
    height: 1024,
    title: "Find Your Himalayan Escape",
    description:
      "Explore snow-capped peaks, peaceful valleys, and unforgettable trails with local guides who know the Himalayas best.",
  },
  {
    image: "/assets/cloned/images/41d00fc27d93.webp",
    width: 1672,
    height: 941,
    title: "Soar Above Bir Billing",
    description:
      "Take in sweeping valley views on a paragliding adventure in Bir Billing, one of Himachal Pradesh's most famous flying destinations.",
  },
  {
    image: "/assets/cloned/images/slider2.jpg",
    width: 1578,
    height: 997,
    title: "Experience Camping in the Himalayas",
    description:
      "Escape into nature with an unforgettable camping experience, surrounded by breathtaking mountain views, peaceful landscapes, cozy camps, and magical starry nights beneath the Himalayan sky.",
  },

  {
    image: "/assets/cloned/images/heorbaner3.webp",
    width: 1200,
    height: 800,
    title: "Journey Through Spiti",
    description:
      "Follow dramatic mountain roads into Spiti, discovering quiet villages, ancient monasteries, and the wide-open Trans-Himalayan landscape.",
  },

];

const heroImageClass =
  "w-full block absolute top-0 left-0 max-w-full overflow-clip object-cover aspect-[auto_768/768] align-middle h-full max-md:opacity-[1]";

export default function HeroBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex];
  const titleWords = activeSlide.title.trim().split(/\s+/);
  const lastWord = titleWords.pop() ?? "";
  const leadingTitle = titleWords.join(" ");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  const showPreviousSlide = () => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  };
  const showNextSlide = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  return (
    <section className="h-132 min-h-110 block relative pt-20 pb-3.5 px-[17.5px] overflow-hidden bg-background max-md:h-[580.5px] max-md:min-h-[27.9125rem] max-md:pt-18 max-lg:pb-4 max-md:px-3 md:max-lg:h-[41.8rem] md:max-lg:min-h-[35.2rem] md:max-lg:px-5 2xl:h-179 2xl:min-h-148.5 2xl:pb-[0.9375rem] 2xl:px-[1.175rem]">
      <img
        key={activeSlide.image}
        className={heroImageClass}
        alt={activeSlide.title}
        height={activeSlide.height}
        sizes="100vw"
        src={activeSlide.image}
        width={activeSlide.width}
      />
      <img
        className="hidden max-md:w-full max-md:h-[36.3125rem] max-md:block max-md:absolute max-md:opacity-[0] max-md:max-w-full max-md:overflow-clip max-md:object-cover max-md:aspect-[auto_768/768] max-md:align-middle max-md:transform-[matrix(1.04234,0,0,1.04234,0,0)] max-md:origin-[187.5px_290.25px]"
        alt=""
        aria-hidden="true"
        height="768"
        sizes="100vw"
        src="/assets/cloned/images/62cc0ff98e62.webp"
        width="768"
      />
      <div className="h-full block absolute top-0 inset-x-0 bg-black/25" />
      <div className="h-full min-h-108.5 flex relative z-10 max-w-400 px-[1.3125rem] flex-col justify-center mx-auto max-md:min-h-[26.525rem] max-md:px-4 md:max-lg:min-h-[35.8rem] md:max-lg:px-6 2xl:min-h-[38.8125rem] 2xl:px-[22.5px]">
        <div className="block min-w-0 w-full">
          <div className="h-49 min-h-49 flex pb-[0.4375rem] flex-col justify-end max-md:h-[292.5px] max-md:min-h-64 max-lg:pb-2 md:max-lg:h-56 md:max-lg:min-h-56 2xl:h-52.5 2xl:min-h-52.5 2xl:pb-[7.5px]">
            <div className="block min-w-0 pt-7 text-white transform-[none] pointer-events-none max-md:opacity-100 max-md:pt-6 max-md:transform-[matrix(1,0,0,1,0,-11.2584)] md:max-lg:pt-8 2xl:pt-7.5">
              <h1 className="block font-body text-[3.3125rem] font-semibold leading-[3.3125rem] tracking-[-1.31px] [filter:drop-shadow(var(--color-017)_0px_4px_3px)_drop-shadow(var(--clr-8)_0px_2px_2px)] pointer-events-none max-w-[49rem] max-md:text-3xl max-md:leading-9 max-md:tracking-[-0.75px] max-lg:max-w-4xl md:max-lg:text-5xl md:max-lg:leading-12 md:max-lg:tracking-[-1.2px] 2xl:text-[3.5rem] 2xl:leading-[3.5rem] 2xl:tracking-[-1.41px] 2xl:max-w-[52.5rem]">
                {leadingTitle ? `${leadingTitle} ` : ""}
                <span className="hero-accent-script">{lastWord}</span>
              </h1>
              <p className="block mt-[1.3125rem] text-white/90 [filter:drop-shadow(var(--color-017)_0px_1px_2px)_drop-shadow(var(--clr-8)_0px_1px_1px)] pointer-events-none max-w-[36.75rem] max-md:mt-4 max-md:text-white max-md:leading-[1.4375rem] max-lg:max-w-2xl md:max-lg:mt-6 md:max-lg:text-base md:max-lg:leading-6 2xl:mt-[22.5px] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:max-w-[39.375rem]">
                {activeSlide.description}
              </p>
            </div>
          </div>
          <div className="block mt-7 max-w-[31.5rem] w-full max-lg:mt-8 max-lg:max-w-xl 2xl:mt-7.5 2xl:max-w-[33.75rem]">
            <form
              action="https://www.google.com/maps/search/"
              method="get"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-[5.3px] rounded-[14px] bg-white shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--color-017)_0px_20px_25px_-5px,var(--color-017)_0px_8px_10px_-6px] max-lg:p-1.5 max-lg:rounded-2xl 2xl:p-[0.35rem] 2xl:rounded-[15px]"
            >
              <div className="flex px-[10.5px] items-center gap-[10.5px] max-lg:px-3 max-lg:gap-3 2xl:px-[11.3px] 2xl:gap-[11.3px]">
                <Icon4 />
                <input
                  className="w-[17.9375rem] block min-w-0 flex-1 overflow-clip text-[#10241f] text-xs leading-[1.125rem] cursor-text h-[38.5px] max-md:w-18.5 max-lg:leading-5 max-lg:[font-size:inherit] max-lg:h-11 md:max-lg:w-[20.6875rem] 2xl:w-[19.3125rem] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem] 2xl:h-[41.25px]"
                  data-ditto-id="style-input"
                  data-component="input"
                  aria-label="Search a Himalayan destination"
                  name="query"
                  required
                  placeholder="Spiti Valley, Triund, Chandratal Lake..."
                />
                <button
                  type="submit"
                  className="h-[2.1875rem] min-h-[2.1875rem] flex min-w-0 py-[10.5px] px-[17.5px] rounded-full justify-center items-center gap-[0.4375rem] text-white text-[0.5625rem] font-bold leading-[0.875rem] tracking-[0.46px] text-center uppercase bg-[#153f32] cursor-pointer max-lg:h-10 max-lg:min-h-10 max-lg:py-3 max-lg:px-5 max-lg:gap-2 max-lg:text-[0.625rem] max-lg:leading-[1rem] max-lg:tracking-[0.52px] 2xl:h-[37.5px] 2xl:min-h-[37.5px] 2xl:py-[11.3px] 2xl:px-[1.175rem] 2xl:gap-[7.5px] 2xl:text-[0.625rem] 2xl:leading-[0.9375rem] 2xl:tracking-[0.49px] hover:bg-primary"
                  data-component="button"
                >
                  Search Destinations
                </button>
              </div>
            </form>
          </div>
          <div className="flex mt-[17.5px] gap-[10.5px] max-lg:mt-5 max-md:flex-col max-lg:gap-3 2xl:mt-[1.175rem] 2xl:gap-[11.3px]">
            <a className="h-[35.5px] min-h-[2.1875rem] flex min-w-0 py-[0.55rem] px-[17.5px] rounded-full justify-center items-center gap-[0.4375rem] text-background text-[0.625rem] font-bold leading-[0.875rem] tracking-[0.48px] uppercase bg-primary shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-12)_0px_25px_50px_-12px] cursor-pointer w-auto max-lg:h-10 max-lg:min-h-10 max-lg:py-2.5 max-lg:px-5 max-lg:gap-2 max-lg:text-[0.6875rem] max-lg:leading-[1rem] max-lg:tracking-[0.54px] max-md:w-full 2xl:h-[37.5px] 2xl:min-h-[37.5px] 2xl:py-[0.5875rem] 2xl:px-[1.175rem] 2xl:gap-[7.5px] 2xl:leading-[0.9375rem] 2xl:tracking-[0.51px] hover:bg-clr-32" data-component="button" href="/contact">
              Start Planning <Icon5 />
            </a>
            <a style={{ color: "white" }} className="h-[35.5px] min-h-[2.1875rem] border border-solid border-surface flex min-w-0 py-[0.55rem] px-[17.5px] rounded-full justify-center items-center gap-[0.4375rem] text-color-001 text-[0.625rem] font-bold leading-[0.875rem] tracking-[0.48px] uppercase bg-clr-13 [backdrop-filter:blur(12px)] cursor-pointer w-auto max-lg:h-10 max-lg:min-h-10 max-lg:py-2.5 max-lg:px-5 max-lg:gap-2 max-lg:text-[0.6875rem] max-lg:leading-[1rem] max-lg:tracking-[0.54px] max-md:w-full 2xl:h-[37.5px] 2xl:min-h-[37.5px] 2xl:py-[0.5875rem] 2xl:px-[1.175rem] 2xl:gap-[7.5px] 2xl:leading-[0.9375rem] 2xl:tracking-[0.51px] hover:border-primary hover:text-primary hover:outline-primary hover:[text-decoration-color:var(--primary)]" data-component="button" href="https://wa.me/919805607017?text=Hi%20Maya%20Tour%20Travel%2C%20I%20want%20to%20plan%20a%20premium%20Himachal%20trip.">
              <Icon6 /> WhatsApp Expert
            </a>
          </div>
        </div>
      </div>

      <div className="w-[10.5625rem] h-7 flex absolute right-[2.1875rem] bottom-[2.1875rem] z-20 items-center gap-3.5 max-md:opacity-0 md:max-lg:w-[12.0625rem] md:max-lg:h-8 md:max-lg:right-10 md:max-lg:bottom-10 md:max-lg:gap-4 2xl:w-[11.3125rem] 2xl:h-7.5 2xl:right-[37.5px] 2xl:bottom-[37.5px] 2xl:gap-[0.9375rem]">
        <div className="flex min-w-0 gap-[0.4375rem] max-lg:gap-2 2xl:gap-[7.5px]" role="group" aria-label="Choose hero slide">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              className={`block min-w-0 rounded-full text-center cursor-pointer h-[5.25px] max-lg:h-1.5 2xl:h-[5.63px] ${index === activeIndex
                ? "bg-primary w-[1.3125rem] max-lg:w-6"
                : "bg-white/50 w-[0.4375rem] max-lg:w-2 2xl:w-[7.5px]"
                }`}
              type="button"
              aria-label={`Go to slide ${index + 1}: ${slide.title}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <div className="border-l border-solid border-l-surface flex min-w-0 pl-3.5 items-center gap-[0.4375rem] max-md:hidden md:max-lg:pl-4 md:max-lg:gap-2 2xl:pl-[0.9375rem] 2xl:gap-[7.5px]">
          <button
            className="flex min-w-0 rounded-full justify-center items-center text-white text-center bg-clr-10 [backdrop-filter:blur(12px)] cursor-pointer h-7 w-7 max-lg:h-8 max-lg:w-8 2xl:h-[1.875rem] 2xl:w-[1.875rem] hover:bg-surface"
            type="button"
            aria-label="Previous slide"
            onClick={showPreviousSlide}
          >
            <Icon7 />
          </button>
          <button
            className="flex min-w-0 rounded-full justify-center items-center text-white text-center bg-clr-10 [backdrop-filter:blur(12px)] cursor-pointer h-7 w-7 max-lg:h-8 max-lg:w-8 2xl:h-[1.875rem] 2xl:w-[1.875rem] hover:bg-surface"
            type="button"
            aria-label="Next slide"
            onClick={showNextSlide}
          >
            <Icon8 />
          </button>
        </div>
      </div>
    </section>
  );
}
