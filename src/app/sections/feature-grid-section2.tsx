"use client";

import { useState } from "react";
import Icon17 from "../svgs/svg-icon17";
import Icon18 from "../svgs/svg-icon18";
import Icon19 from "../svgs/svg-icon19";
import Icon20 from "../svgs/svg-icon20";
import ListRow, { type ListRowData } from "../components/list-row";
import FeatureCard3 from "../components/feature-card3";
import { FeatureCard3_styles } from "../_styles";
import { features2 as featuresContent, type Features2Item } from "../content";

const ListRow_data: ListRowData[] = [
  { text: "Track wild Snow Leopards in Spiti" },
  { text: "Warm woodfired homestays" },
  { text: "Skiing down Solang's fresh powder" }
];

type FeatureGridSection2Props = {
  listRowData?: ListRowData[];
  features?: Features2Item[];
};

export default function FeatureGridSection2({
  listRowData = ListRow_data,
  features = featuresContent
}: FeatureGridSection2Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeFeature = features[activeIndex] ?? features[0];

  if (!activeFeature) return null;

  const [temperature, ...descriptionParts] = activeFeature.description.split(" • ");
  const highlights = activeFeature.highlights ?? (activeIndex === 0 ? listRowData.map((item) => item.text) : []);

  return (
    <section className="border-t border-solid border-t-border block py-[1.3125rem] px-7 bg-surface-3 max-md:p-4 md:max-lg:p-6 2xl:py-[22.5px] 2xl:px-7.5">
      <div className="pt-10 mb-10 relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="block mb-7 text-left max-lg:mb-8 max-md:text-center 2xl:mb-7.5">
          <span className="block mb-3.5 text-primary text-[0.5625rem] font-bold leading-[0.8125rem] tracking-[0.87px] uppercase max-lg:mb-4 max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] max-lg:tracking-[0.99px] 2xl:mb-[0.9375rem] 2xl:leading-3.5 2xl:tracking-[0.93px]">
            Himalayan Climate Cycle
          </span>
          <h2 className="mt-3 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-4xl" data-component="heading">
            Himachal Through the Seasons
          </h2>
          <p className="block mt-3.5 max-w-[36.75rem] max-lg:mt-4 max-lg:text-base max-lg:leading-6 max-lg:max-w-2xl 2xl:mt-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:max-w-[39.375rem]">
            The mountains change color every three months. Witness the shift from snow-covered wooden cabins to apple blossoms and golden autumn peaks.
          </p>
        </div>
        <div className="grid items-stretch gap-7 grid-cols-12 max-lg:gap-8 max-lg:grid-cols-1 2xl:gap-7.5">
          <div className="h-132 min-h-120 border border-solid border-border flex relative min-w-0 rounded-[21px] flex-col col-start-[span_7] col-end-[span_7] overflow-hidden bg-color-011 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--color-017)_0px_20px_25px_-5px,var(--color-017)_0px_8px_10px_-6px] max-md:h-[36.025rem] max-lg:rounded-3xl max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] md:max-lg:h-120 2xl:h-132.5 2xl:rounded-[22.5px]">
            <div className="block absolute top-0 inset-x-0 z-0 min-w-0 h-full">
              <img
                className="w-full block max-w-full overflow-clip object-cover align-middle h-full transition-opacity duration-300"
                data-component="image"
                alt={activeFeature.alt}
                src={activeFeature.imgSrc}
              />
              <div className="h-full block absolute top-0 inset-x-0" style={{ backgroundImage: "linear-gradient(to top, var(--clr-26), var(--clr-11), var(--clr-12))" }} />
            </div>
            <div className=" flex relative z-10 min-w-0 p-[2.1875rem] flex-col justify-between grow text-color-001 h-full max-md:p-8 md:max-lg:p-10 2xl:p-[37.5px]">
              <div className="block min-w-0">
                <span style={{ color: "white" }} className="border border-solid border-border inline-flex py-[3.5px] px-[10.5px] rounded-full items-center gap-[5.3px] text-primary text-[0.625rem] font-black leading-[0.9375rem] tracking-[2.2px] uppercase bg-color-013 [backdrop-filter:blur(4px)] max-lg:py-1 max-lg:px-3 max-lg:gap-1.5 2xl:py-1 2xl:px-[11.3px] 2xl:gap-[0.35rem]" data-component="badge">
                  <Icon17 />
                  {" "}{activeFeature.label}
                </span>
                <h3 style={{ color: "white" }} className="block mt-3.5 font-body text-[2.625rem] font-bold leading-10.5 max-lg:mt-4 max-md:text-3xl max-md:leading-7.5 md:max-lg:text-4xl md:max-lg:leading-10 2xl:mt-[0.9375rem] 2xl:text-[2.8125rem] 2xl:leading-[2.8125rem]" data-component="heading">
                  {activeFeature.title}
                </h3>
                <div className="flex mt-3.5 pt-[0.4375rem] flex-wrap gap-3.5 max-lg:mt-4 max-lg:pt-2 max-lg:gap-4 2xl:mt-[0.9375rem] 2xl:pt-[7.5px] 2xl:gap-[0.9375rem]">
                  <div className="border border-solid border-surface-2 flex min-w-0 py-[5.3px] px-[10.5px] rounded-[10.5px] items-center gap-[0.4375rem] bg-clr-12 [backdrop-filter:blur(4px)] max-lg:py-1.5 max-lg:px-3 max-lg:rounded-xl max-lg:gap-2 2xl:py-[0.35rem] 2xl:px-[11.3px] 2xl:rounded-[11.3px] 2xl:gap-[7.5px]">
                    <Icon18 />
                    <span style={{ color: "white" }} className="block min-w-0 text-color-009 text-[0.625rem] font-bold leading-[0.9375rem]">
                      {temperature}
                    </span>
                  </div>
                  <div className="border border-solid border-surface-2 flex min-w-0 py-[5.3px] px-[10.5px] rounded-[10.5px] items-center gap-[0.4375rem] bg-clr-12 [backdrop-filter:blur(4px)] max-lg:py-1.5 max-lg:px-3 max-lg:rounded-xl max-lg:gap-2 2xl:py-[0.35rem] 2xl:px-[11.3px] 2xl:rounded-[11.3px] 2xl:gap-[7.5px]">
                    <Icon19 />
                    <span style={{ color: "white" }} className="block min-w-0 max-w-50 overflow-hidden text-color-009 text-[0.625rem] font-bold leading-[0.9375rem] whitespace-nowrap text-nowrap">
                      {activeFeature.conditions}
                    </span>
                  </div>
                </div>
              </div>
              <div className="block min-w-0 mt-7 max-lg:mt-8 2xl:mt-7.5">
                <p style={{ color: "white" }} className="block max-w-[31.5rem] max-md:leading-[1.4375rem] max-lg:max-w-xl md:max-lg:text-base md:max-lg:leading-6 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:max-w-[33.75rem]">
                  {descriptionParts.join(" • ")}
                </p>
                <div className="block mt-[1.3125rem] max-lg:mt-6 2xl:mt-[22.5px]">
                  <p style={{ color: "white" }} className="block text-primary text-[0.625rem] font-black leading-[0.9375rem] tracking-[0.5px] uppercase">
                    Seasonal Highlights
                  </p>
                  <ul className="grid mt-[0.4375rem] gap-[0.4375rem] text-color-009 text-[0.6875rem] font-semibold leading-3.5 [list-style-type:none] list-outside grid-rows-2 grid-cols-2 max-lg:mt-2 max-lg:gap-2 max-lg:text-xs max-lg:leading-4 max-md:grid-rows-3 max-md:grid-cols-1 2xl:mt-[7.5px] 2xl:gap-[7.5px] 2xl:leading-[0.9375rem]">
                    {highlights.map((text, i) => <ListRow key={`${activeFeature.title}-${i}`} d={{ text }} />)}
                  </ul>
                </div>
                <div className="block mt-[1.3125rem] pt-[0.4375rem] max-lg:mt-6 max-lg:pt-2 2xl:mt-[22.5px] 2xl:pt-[7.5px]">
                  <a style={{ color: "white", backgroundColor: "#C9A84C" }} className="h-[2.1875rem] min-h-[2.1875rem] inline-flex py-[0.55rem] px-[17.5px] rounded-full justify-center items-center gap-[0.4375rem] text-[0.625rem] font-bold leading-[0.875rem] tracking-[0.48px] text-center uppercase bg-color-006 cursor-pointer w-auto max-md:h-[3.2875rem] max-lg:min-h-10 max-md:flex max-lg:py-2.5 max-lg:px-5 max-lg:gap-2 max-lg:text-[0.6875rem] max-lg:leading-[1rem] max-lg:tracking-[0.54px] max-md:w-full md:max-lg:h-10 2xl:h-[37.5px] 2xl:min-h-[37.5px] 2xl:py-[0.5875rem] 2xl:px-[1.175rem] 2xl:gap-[7.5px] 2xl:leading-[0.9375rem] 2xl:tracking-[0.51px] hover:bg-primary" data-component="button" href={activeFeature.href}>
                    {`Explore ${activeFeature.title} Packages `}
                    <Icon20 />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-col justify-center gap-[10.5px] col-start-[span_5] col-end-[span_5] max-lg:gap-3 max-lg:[grid-column-start:initial] max-lg:[grid-column-end:initial] 2xl:gap-[11.3px]">
            <div className="block min-w-0 mb-[3.5px] text-[0.6875rem] font-black leading-3.5 tracking-[0.53px] uppercase max-lg:hidden 2xl:mb-1 2xl:leading-[0.9375rem] 2xl:tracking-[0.56px]">
              Select Cycle Phase
            </div>
            <div className="w-full grid min-w-0 max-h-125 pr-[3.5px] gap-[0.55rem] overflow-auto max-lg:pr-1 max-lg:gap-2.5 2xl:pr-1 2xl:gap-[0.5875rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-1">
              {features.map((feature, i) => (
                <div
                  key={`${feature.title}-${i}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocusCapture={() => setActiveIndex(i)}
                >
                  <FeatureCard3
                    d={feature}
                    styles={FeatureCard3_styles[activeIndex === i ? 0 : i] ?? FeatureCard3_styles[1]}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
