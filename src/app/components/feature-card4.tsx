import type { FeatureCard4Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type FeatureCard4Data = {
  alt: string;
  imgSrc: string;
  text: string;
  title: string;
  description: string;
  href: string;
};

export default function FeatureCard4({ d, styles }: { d: FeatureCard4Data; styles: FeatureCard4Styles }) {
  return (
    <div className={cn(" flex relative min-w-0 rounded-[28px] flex-col justify-end overflow-hidden bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--color-017)_0px_4px_6px_-1px,var(--color-017)_0px_2px_4px_-2px] aspect-video max-lg:rounded-4xl max-md:aspect-[4/3] 2xl:rounded-[30px]", styles.className)}>
      <img className="w-full block absolute top-0 left-0 min-w-0 max-w-full overflow-clip object-cover aspect-[auto_800/1200] align-middle h-full" data-component="image" alt={d.alt} height="1200" src={d.imgSrc} width="800" />
      <div className="h-full block absolute top-0 inset-x-0 min-w-0" style={{ backgroundImage: "linear-gradient(to top, var(--color-005), var(--clr-28), var(--clr-1))" }} />
      <div className="block relative z-10 min-w-0 p-[1.3125rem] text-color-001 max-lg:p-6 2xl:p-[22.5px]">
        <span className="border border-solid border-border inline-block mb-[3.5px] py-0.5 px-[0.4375rem] rounded-full text-white text-[0.5rem] font-bold leading-[0.75rem] tracking-[0.77px] uppercase max-lg:mb-1 max-lg:px-2 max-lg:text-[0.5625rem] max-lg:leading-[0.8125rem] max-lg:tracking-[0.88px] 2xl:mb-1 2xl:px-[7.5px] 2xl:tracking-[0.83px]">
          {d.text}
        </span>
        <h3 className="block mt-[3.5px] font-body text-white font-bold leading-[1.25rem] max-lg:mt-1 max-lg:text-lg max-lg:leading-[1.4375rem] 2xl:mt-1 2xl:text-[1.0625rem] 2xl:leading-[1.3125rem]" data-component="heading">
          {d.title}
        </h3>
        <p className="mt-[3.5px] overflow-hidden text-white text-[0.625rem] font-medium leading-[0.9375rem] line-clamp-1 max-lg:mt-1 2xl:mt-1">
          {d.description}
        </p>
        <a className="inline-flex mt-[3.5px] items-center gap-[3.5px] text-white text-[0.5625rem] font-black leading-[0.875rem] tracking-[0.45px] uppercase cursor-pointer max-lg:mt-1 max-lg:gap-1 2xl:mt-1 2xl:gap-1" data-component="link" href={d.href}>
          {"Explore Theme "}
          <svg className="w-auto h-2.5 block min-w-0 overflow-hidden align-middle focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}
