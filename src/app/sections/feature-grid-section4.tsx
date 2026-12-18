import FeatureGridItem from "../components/feature-grid-item";
import { features4 as featuresContent } from "../content";
/** Feature Grid section. */
export default function FeatureGridSection4({ features = featuresContent } = {}) {
  return (
    <section className=" mt-10 mb-10 border-t border-solid border-t-border block pt-[1.3125rem] pb-[2.1875rem] px-7 bg-background max-md:pt-4 max-lg:pb-10 max-md:px-4 md:max-lg:pt-6 md:max-lg:px-6 2xl:pt-[22.5px] 2xl:pb-[37.5px] 2xl:px-7.5">
      <div className="block max-w-400 px-[1.3125rem] mx-auto max-md:px-4 md:max-lg:px-6 2xl:px-[22.5px]">
        <div className="block mb-10.5 mx-auto text-center max-w-[42rem] max-lg:mb-12 max-lg:max-w-3xl 2xl:mb-[2.8125rem] 2xl:max-w-[45rem]">
          <span className="block mb-3.5 text-primary text-[0.5625rem] font-bold leading-[0.8125rem] tracking-[0.87px] uppercase max-lg:mb-4 max-lg:text-[0.625rem] max-lg:leading-[0.9375rem] max-lg:tracking-[0.99px] 2xl:mb-[0.9375rem] 2xl:leading-3.5 2xl:tracking-[0.93px]">
            The Definitive Guide
          </span>
          <h2 className="block mt-3.5 text-color-003 font-body text-[2rem] font-semibold leading-[2.1875rem] max-lg:mt-4 max-md:text-3xl max-md:leading-9 md:max-lg:text-4xl md:max-lg:leading-10 2xl:mt-[0.9375rem] 2xl:text-[2.125rem] 2xl:leading-[2.375rem]" data-component="heading">
            {"Your Complete Guide to Himachal Tour Packages & Treks"}
          </h2>
          <p className="block mt-[17.5px] text-muted-foreground max-lg:mt-5 max-md:leading-[1.4375rem] md:max-lg:text-base md:max-lg:leading-6 2xl:mt-[1.175rem] 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem]">
            {"Welcome to the ultimate resource for planning your journey into the Himalayas. As a premium "}
            <strong className="inline font-bold">
              Himachal Travel Agency
            </strong>
            {", Maya Tour Travel and Trekking Agency specializes in crafting authentic, locally-guided experiences. Whether you are seeking peaceful "}
            <strong className="inline font-bold">
              Shimla Tour Packages
            </strong>
            {" for your family, or adrenaline-pumping "}
            <strong className="inline font-bold">
              Trekking in Himachal
            </strong>
            , our expertise ensures a seamless mountain adventure.
          </p>
        </div>
        <div className="w-full grid gap-[1.3125rem] grid-cols-3 max-lg:gap-6 max-md:grid-cols-1 md:max-lg:grid-cols-2 2xl:gap-[22.5px]">
          {features.map((d) => <FeatureGridItem key={d.variant} d={d} />)}
        </div>
      </div>
    </section>
  );
}
