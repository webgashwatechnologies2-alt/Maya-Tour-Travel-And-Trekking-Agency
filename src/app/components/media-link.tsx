import type { ReactNode } from "react";
import type { MediaLinkStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaLinkData = {
  kind?: string;
  href: string;
  icon: ReactNode;
  label: string;
  label2: string;
  kind2?: string;
};

export default function MediaLink({ d, styles }: { d: MediaLinkData; styles: MediaLinkStyles }) {
  return (
    <a className="flex min-w-0 px-[24.5px] items-center shrink-0 gap-[0.4375rem] cursor-pointer max-md:px-5 max-lg:gap-2 md:max-lg:px-7 2xl:px-[26.3px] 2xl:gap-[7.5px]" data-component={d.kind} href={d.href}>
      <span className={cn("w-4.5 h-4.5 flex min-w-0 rounded-full justify-center items-center shrink-0", styles.className)}>
        <svg style={{color:'#BD8732'}}  className={cn("h-2.5 block min-w-0 overflow-hidden align-middle focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]", styles.className2)} aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" data-component={d.kind2}>{d.icon}</svg>
      </span>
      <span className="flex min-w-0 items-center shrink-0 gap-[5.3px] max-lg:gap-1.5 2xl:gap-[0.35rem]">
        <span style={{color:'white'}} className={cn("block min-w-0 shrink-0 text-[0.625rem] font-white leading-[0.9375rem] tracking-[1.2px] uppercase max-md:text-[0.5625rem] max-md:leading-[0.875rem] max-md:tracking-[1.08px]", styles.className3)}>
          {d.label}
        </span>
        <span className="block min-w-0 shrink-0 text-white text-[0.625rem] font-medium leading-[0.9375rem] max-md:text-[0.5625rem] max-md:leading-[0.875rem]">
          {d.label2}
        </span>
      </span>
      <span className={cn("block min-w-0 shrink-0 text-clr-3 text-[0.5rem] font-white leading-3", styles.className4)}>
        ◆
      </span>
    </a>
  );
}
