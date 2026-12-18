"use client";

import { useId, useState } from "react";
import type { MediaTile3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile3Data = {
  label: string;
  answer: string;
};
/** A media tile. */
export default function MediaTile3({ d, styles }: { d: MediaTile3Data; styles: MediaTile3Styles }) {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = useId();

  return (
    <div className={cn("border border-solid border-border block rounded-[6.5px] overflow-hidden max-lg:rounded-lg 2xl:rounded-[7.3px]", styles.className)}>
      <button
        id={`${answerId}-trigger`}
        type="button"
        aria-expanded={isOpen}
        aria-controls={`${answerId}-panel`}
        onClick={() => setIsOpen((open) => !open)}
        className="flex p-[17.5px] justify-between items-center gap-[17.5px] text-left cursor-pointer w-full max-lg:p-5 max-lg:gap-5 2xl:p-[1.175rem] 2xl:gap-[1.175rem]"
        data-component="button"
      >
        <div className="flex min-w-0 items-center gap-3.5 max-lg:gap-4 2xl:gap-[0.9375rem]">
          <svg className="w-auto h-4.5 block min-w-0 shrink-0 overflow-hidden align-middle text-primary focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="18" stroke="currentColor" viewBox="0 0 24 24" width="18" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <path d="M12 17h.01" />
          </svg>
          <span className="block min-w-0 font-body font-medium max-md:leading-5 md:max-lg:text-base md:max-lg:leading-6 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem]">
            {d.label}
          </span>
        </div>
        <svg className={cn("w-auto h-4.5 block min-w-0 shrink-0 overflow-hidden align-middle text-primary transition-transform focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]", isOpen && "rotate-180")} data-component="icon" aria-hidden="true" fill="none" height="18" stroke="currentColor" viewBox="0 0 24 24" width="18" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        id={`${answerId}-panel`}
        role="region"
        aria-labelledby={`${answerId}-trigger`}
        hidden={!isOpen}
        className="px-[17.5px] pb-[17.5px] text-sm leading-6 text-color-003 max-lg:px-5 max-lg:pb-5"
      >
        {d.answer}
      </div>
    </div>
  );
}
