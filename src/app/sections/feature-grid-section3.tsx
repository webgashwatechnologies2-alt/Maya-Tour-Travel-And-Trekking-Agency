"use client";

import { useState } from "react";
import TextLink2 from "../components/text-link2";
import FeatureCard4 from "../components/feature-card4";
import { TextLink2_styles, FeatureCard4_styles } from "../_styles";
import { textLink2Data as textLink2DataContent, features3 as featuresContent } from "../content";
/** Feature Grid section. */
export default function FeatureGridSection3({ textLink2Data = textLink2DataContent, features = featuresContent } = {}) {
  const [activeCategory, setActiveCategory] = useState("All Experiences");
  const categories: Record<string, string[]> = {
    "Culinary Trails": ["Local Cuisine"],
    Adventure: ["Wilderness Stays", "Thrill Seekers", "Road Trips"],
    "Heritage & Slow Travel": ["Couples & Honeymoons", "Local Encounters", "Relaxed Travel", "Offbeat Paths", "Cultural Celebrations"],
  };
  const visibleFeatures = activeCategory === "All Experiences"
    ? features
    : features.filter((feature) => categories[activeCategory]?.includes(feature.text));

  return (
    <section className="border-t border-solid border-t-border block py-[1.3125rem] px-7 bg-background max-md:p-4 md:max-lg:p-6 2xl:py-[22.5px] 2xl:px-7.5">
      <div className="pt-10 mb-10 relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="flex pt-10 mb-[17.5px] justify-between items-end gap-3.5 max-lg:mb-5 max-md:flex-col max-lg:gap-4 max-md:[align-items:initial] 2xl:mb-[1.175rem] 2xl:gap-[0.9375rem]">
          <div className="block min-w-0">
            <span className="block mb-3.5 text-primary text-[0.5625rem] font-bold leading-[0.8125rem] tracking-[0.87px] uppercase max-lg:mb-4 max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] max-lg:tracking-[0.99px] 2xl:mb-[0.9375rem] 2xl:leading-3.5 2xl:tracking-[0.93px]">
              Living the Moment
            </span>
            <h2 className="mt-3 font-body text-2xl font-semibold leading-tight text-[#164033] sm:text-3xl lg:text-4xl" data-component="heading">
              Experiences We Love
            </h2>
            <p className="block mt-3.5 max-w-[36.75rem] max-lg:mt-4 max-lg:text-base max-lg:leading-6 max-lg:max-w-2xl 2xl:mt-[0.9375rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem] 2xl:max-w-[39.375rem]">
              Himalayan travel isn't just about peaks. It's about private campfires, local siddu feasts, weaving looms, and rides through ancient loops.
            </p>
          </div>
          <div className="flex min-w-0 flex-wrap shrink-0 gap-[0.4375rem] max-lg:gap-2 2xl:gap-[7.5px]">
            {textLink2Data.map((d, i) => (
              <TextLink2
                key={d.label}
                d={d}
                isActive={activeCategory === d.label}
                onSelect={() => setActiveCategory(d.label)}
                styles={TextLink2_styles[activeCategory === d.label ? 0 : i] ?? TextLink2_styles[1]}
              />
            ))}
          </div>
        </div>
        <div className="w-full grid gap-3.5 max-lg:gap-4 2xl:gap-[0.9375rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {visibleFeatures.map((d, i) => <FeatureCard4 key={d.title} d={d} styles={FeatureCard4_styles[i] ?? {}} />)}
        </div>
      </div>
    </section>
  );
}
