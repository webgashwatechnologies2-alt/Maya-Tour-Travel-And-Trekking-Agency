import type { MediaCard3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCard3Data = {
  href: string;
  description: string;
  title: string;
  label: string;
};
/** A card with media + heading. */
export default function MediaCard3({ d, styles }: { d: MediaCard3Data; styles: MediaCard3Styles }) {
  return (
    <div className="h-[10.1625rem] block opacity-0 min-w-0 transform-[matrix(1,0,0,1,0,16)] 2xl:hidden">
      <a className={cn("border border-solid border-surface-2 flex p-[24.5px] rounded-[14px] flex-col justify-between gap-3.5 cursor-pointer h-full max-md:p-3.5 max-lg:rounded-2xl max-lg:gap-4 md:max-lg:p-7 2xl:hidden hover:bg-surface-2", styles.className)} data-component="link" href={d.href}>
        <div className="block min-w-0 2xl:hidden">
          <p className="block mb-[0.4375rem] text-primary text-[0.5rem] font-black leading-[0.8125rem] tracking-[1.68px] uppercase max-lg:mb-2 max-md:text-[0.5625rem] max-md:tracking-[1.76px] md:max-lg:text-[0.625rem] md:max-lg:leading-[0.875rem] md:max-lg:tracking-[1.92px] 2xl:hidden">
            {d.description}
          </p>
          <h3 className="overflow-hidden font-body text-lg font-semibold leading-[1.5625rem] line-clamp-2 max-md:text-xs max-md:leading-[1.0625rem] md:max-lg:text-xl md:max-lg:leading-7 2xl:hidden" data-component="heading">
            {d.title}
          </h3>
          <p className="mt-[3.5px] overflow-hidden text-color-023 text-[0.6875rem] leading-3.5 line-clamp-1 max-lg:mt-1 max-md:text-[0.625rem] max-md:leading-[0.9375rem] md:max-lg:text-xs md:max-lg:leading-4 2xl:hidden">
            Luxury Road Safari
          </p>
        </div>
        <div className="border-t border-solid border-t-surface-2 flex min-w-0 pt-[10.5px] justify-between items-center gap-[0.4375rem] max-lg:pt-3 max-lg:gap-2 2xl:hidden">
          <span className="block min-w-0 text-primary font-body text-base font-bold leading-[1.5625rem] max-md:text-xs max-md:leading-4 md:max-lg:text-lg md:max-lg:leading-7 2xl:hidden">
            {d.label}
          </span>
          <span className="flex min-w-0 items-center gap-[3.5px] text-color-024 text-[0.5rem] font-bold leading-[0.8125rem] tracking-[0.42px] uppercase max-lg:gap-1 max-md:text-[0.5625rem] max-md:tracking-[0.44px] md:max-lg:text-[0.625rem] md:max-lg:leading-[0.875rem] md:max-lg:tracking-[0.48px] 2xl:hidden">
            {"Route "}
            <svg className="w-auto h-[0.6875rem] block min-w-0 shrink-0 overflow-hidden align-middle text-primary 2xl:hidden focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="11" stroke="currentColor" viewBox="0 0 24 24" width="11" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </div>
      </a>
    </div>
  );
}
