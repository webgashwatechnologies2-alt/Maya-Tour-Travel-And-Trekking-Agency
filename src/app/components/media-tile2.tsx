import type { MediaTile2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaTile2Data = {
  description: string;
  description2: string;
};
/** A media tile. */
export default function MediaTile2({ d, styles }: { d: MediaTile2Data; styles: MediaTile2Styles }) {
  return (
    <div className={cn("block cursor-default", styles.className)}>
      <div className="flex items-start gap-3.5 max-lg:gap-4 2xl:gap-[0.9375rem]">
        <svg className="w-auto h-4 block min-w-0 mt-[3.5px] overflow-hidden align-middle max-lg:mt-1 2xl:mt-1" data-component="icon" aria-hidden="true" fill="none" height="16" stroke="currentColor" viewBox="0 0 24 24" width="16" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="19" r="3" />
          <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
          <circle cx="18" cy="5" r="3" />
        </svg>
        <div className="block min-w-0">
          <p className="block text-color-003 text-xs font-semibold leading-[1.125rem] max-lg:leading-5 max-lg:[font-size:inherit] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem]">
            {d.description}
          </p>
          <p className="block mt-0.5 text-[0.5625rem] leading-[0.875rem] max-lg:text-[0.625rem] max-lg:leading-[1rem] 2xl:text-[0.625rem] 2xl:leading-[0.9375rem]">
            {d.description2}
          </p>
        </div>
      </div>
    </div>
  );
}
