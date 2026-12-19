import type { MediaCard2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type MediaCard2Data = {
  alt: string;
  imgSrc: string;
  text: string;
  text2: string;
  text3: string;
  description: string;
  title: string;
  description2: string;
  description3: string;
  text4: string;
  text5: string;
  text6: string;
  href: string;
  href2: string;
};
export default function MediaCard2({ d, styles }: { d: MediaCard2Data; styles?: MediaCard2Styles }) {
  return (
    <div className="h-[22.8125rem] block min-w-0 shrink-0 w-auto max-lg:w-[85vw]">
      <div className={cn("border border-solid border-accent flex rounded-[10.5px] flex-col overflow-hidden bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] cursor-pointer h-full max-lg:rounded-xl 2xl:rounded-[11.3px]", styles?.className)}>
        <div className="h-31.5 block relative min-w-0 overflow-hidden max-md:h-32 md:max-lg:h-36 2xl:h-[8.4375rem]">
          <img className="w-full block max-w-full overflow-clip object-cover align-middle h-full" data-component="image" alt={d.alt} src={d.imgSrc} />
          <div className="h-full block absolute top-0 inset-x-0" style={{ backgroundImage: "" }} />
          <div style={{color: 'white'}} className={cn("h-[0.85rem] block absolute top-[0.55rem] left-[0.55rem] py-0.5 px-[0.4375rem] rounded-full text-color-006 text-[0.4375rem] font-bold leading-2.5 tracking-[1.21px] uppercase bg-color-009 2xl:h-[14.5px] 2xl:top-[0.5875rem] 2xl:left-[0.5875rem] 2xl:px-[7.5px] 2xl:leading-[0.6875rem] 2xl:tracking-[1.3px]", styles?.className2)}>
            {d.text}
          </div>
          <div className={cn("h-[0.9375rem] flex absolute bottom-[0.55rem] inset-x-[0.55rem] flex-wrap gap-[3.5px] 2xl:h-4 2xl:bottom-[0.5875rem] 2xl:inset-x-[0.5875rem] 2xl:gap-1", styles?.className3)}>
            <span style={{color: 'white'}} className="border border-solid border-surface block min-w-0 py-0.5 px-[5.3px] rounded-full text-color-001 text-[0.375rem] font-bold leading-[0.625rem] tracking-[0.88px] uppercase bg-color-013 max-lg:px-1.5 max-lg:text-[0.4375rem] max-lg:leading-[0.6875rem] max-lg:tracking-[1.01px] 2xl:px-[0.35rem] 2xl:text-[0.4375rem] 2xl:tracking-[0.95px]">
              {d.text2}
            </span>
            <span style={{color: 'white'}} className="border border-solid border-surface block min-w-0 py-0.5 px-[5.3px] rounded-full text-color-001 text-[0.375rem] font-bold leading-[0.625rem] tracking-[0.88px] uppercase bg-color-013 max-lg:px-1.5 max-lg:text-[0.4375rem] max-lg:leading-[0.6875rem] max-lg:tracking-[1.01px] 2xl:px-[0.35rem] 2xl:text-[0.4375rem] 2xl:tracking-[0.95px]">
              {d.text3}
            </span>
          </div>
        </div>
        <div className="flex min-w-0 p-[12.3px] flex-col flex-1 max-md:p-3 md:max-lg:p-3.5 2xl:p-[13.1px]">
          <div className="flex min-w-0 mb-[5.3px] justify-between items-center gap-[10.5px] max-lg:mb-1.5 max-lg:gap-3 2xl:mb-[0.35rem] 2xl:gap-[11.3px]">
            <p className="flex min-w-0 items-center gap-[3.5px] overflow-hidden text-primary text-[0.4375rem] font-bold leading-[0.6875rem] tracking-[1.31px] uppercase whitespace-nowrap text-nowrap max-lg:gap-1 max-lg:text-[0.5rem] max-lg:leading-[0.8125rem] max-lg:tracking-[1.5px] 2xl:gap-1 2xl:text-[0.5rem] 2xl:leading-[0.75rem] 2xl:tracking-[1.4px]">
              <svg className="w-auto h-2.5 block min-w-0 overflow-hidden align-middle focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="block min-w-0 overflow-hidden">
                {d.description}
              </span>
            </p>
            <svg className="w-auto h-3.5 block min-w-0 overflow-hidden align-middle text-muted focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="14" stroke="currentColor" viewBox="0 0 24 24" width="14" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 7h10v10" />
              <path d="M7 17 17 7" />
            </svg>
          </div>
          <h3 className="min-w-0 overflow-hidden font-body font-semibold line-clamp-1 max-md:leading-[1.125rem] md:max-lg:text-base md:max-lg:leading-6 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem]" data-component="heading">
            {d.title}
          </h3>
          <p className="min-w-0 mt-0.5 overflow-hidden text-color-006 text-[0.625rem] font-semibold leading-[0.9375rem] line-clamp-1">
            {d.description2}
          </p>
          <p className="min-w-0 mt-[5.3px] overflow-hidden text-muted-foreground text-[0.6875rem] leading-[1.125rem] line-clamp-2 max-lg:mt-1.5 max-md:text-[0.625rem] max-md:leading-[1rem] 2xl:mt-[0.35rem]">
            {d.description3}
          </p>
          <div className="grid min-w-0 mt-[0.4375rem] gap-[5.3px] text-muted-foreground text-[0.5rem] leading-[0.75rem] grid-cols-2 max-lg:mt-2 max-lg:gap-1.5 max-lg:text-[0.5625rem] max-lg:leading-[0.8125rem] 2xl:mt-[7.5px] 2xl:gap-[0.35rem]">
            <span className="flex min-w-0 py-[3.5px] px-[5.3px] rounded-[10.5px] items-center gap-[3.5px] bg-color-016 max-lg:py-1 max-lg:px-1.5 max-lg:rounded-xl max-lg:gap-1 2xl:py-1 2xl:px-[0.35rem] 2xl:rounded-[11.3px] 2xl:gap-1">
              <svg className="w-auto h-2.5 block min-w-0 overflow-hidden align-middle text-primary focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v4" />
                <path d="M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
                <path d="M8 14h.01" />
                <path d="M12 14h.01" />
                <path d="M16 14h.01" />
                <path d="M8 18h.01" />
                <path d="M12 18h.01" />
                <path d="M16 18h.01" />
              </svg>
              <span className="block min-w-0 overflow-hidden whitespace-nowrap text-nowrap">
                {d.text4}
              </span>
            </span>
            <span className="flex min-w-0 py-[3.5px] px-[5.3px] rounded-[10.5px] items-center gap-[3.5px] bg-color-016 max-lg:py-1 max-lg:px-1.5 max-lg:rounded-xl max-lg:gap-1 2xl:py-1 2xl:px-[0.35rem] 2xl:rounded-[11.3px] 2xl:gap-1">
              <svg className="w-auto h-2.5 block min-w-0 overflow-hidden align-middle text-primary focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
              </svg>
              <span className="block min-w-0 overflow-hidden whitespace-nowrap text-nowrap">
                {d.text5}
              </span>
            </span>
          </div>
          <div className="border-t border-solid border-t-border flex min-w-0 mt-[0.55rem] py-[0.4375rem] justify-between items-center max-lg:mt-2.5 max-lg:py-2 2xl:mt-[0.5875rem] 2xl:py-[7.5px]">
            <span className="block min-w-0 text-color-019 font-body font-semibold max-md:leading-5 md:max-lg:text-base md:max-lg:leading-6 2xl:text-[0.9375rem] 2xl:leading-[1.4375rem]">
              {d.text6}
            </span>
            <span className="flex min-w-0 items-center shrink-0 gap-[3.5px] text-color-006 text-[0.4375rem] font-bold leading-[0.6875rem] tracking-[1.16px] uppercase max-lg:gap-1 max-lg:text-[0.5rem] max-lg:leading-[0.8125rem] max-lg:tracking-[1.33px] 2xl:gap-1 2xl:text-[0.5rem] 2xl:leading-[0.75rem] 2xl:tracking-[1.25px]">
              View route
              <svg className="w-auto h-[0.6875rem] block min-w-0 overflow-hidden align-middle focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="11" stroke="currentColor" viewBox="0 0 24 24" width="11" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="19" r="3" />
                <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                <circle cx="18" cy="5" r="3" />
              </svg>
            </span>
          </div>
          <div className="border-t border-solid border-t-border grid min-w-0 mt-[3.5px] pt-[0.55rem] gap-[5.3px] grid-cols-3 max-lg:mt-1 max-lg:pt-2.5 max-md:gap-1 md:max-lg:gap-1.5 2xl:mt-1 2xl:pt-[0.5875rem] 2xl:gap-[0.35rem]">
            <a className={cn("border border-solid border-border flex min-w-0 py-[0.4375rem] px-[3.5px] rounded-[10.5px] justify-center items-center gap-[3.5px] overflow-hidden text-color-006 text-[0.625rem] font-bold leading-[0.9375rem] tracking-[0.25px] uppercase max-md:py-1.5 max-md:px-0.5 max-lg:rounded-xl max-md:gap-0.5 max-md:text-[0.5rem] max-md:leading-3 max-md:tracking-[inherit] md:max-lg:py-2 md:max-lg:px-1 md:max-lg:gap-1 md:max-lg:text-[0.5625rem] md:max-lg:leading-[0.875rem] md:max-lg:tracking-[0.23px] 2xl:py-[7.5px] 2xl:px-1 2xl:rounded-[11.3px] 2xl:gap-1", styles?.className4)} data-component="link" data-dual-call="true" href="tel:+919805607017" title="Call Expert Guide: +91 98056 07017 / +91 86288 40599">
              <svg className="w-auto h-3 block min-w-0 shrink-0 overflow-hidden align-middle text-primary max-md:h-2.5 focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
              </svg>
              <span className="block min-w-0 overflow-hidden whitespace-nowrap text-nowrap">
                Call
              </span>
            </a>
            <a className={cn("border border-solid border-color-008 flex min-w-0 py-[0.4375rem] px-[3.5px] rounded-[10.5px] justify-center items-center gap-[3.5px] overflow-hidden text-color-015 text-[0.625rem] font-bold leading-[0.9375rem] tracking-[0.25px] uppercase bg-color-021 max-md:py-1.5 max-md:px-0.5 max-lg:rounded-xl max-md:gap-0.5 max-md:text-[0.5rem] max-md:leading-3 max-md:tracking-[inherit] md:max-lg:py-2 md:max-lg:px-1 md:max-lg:gap-1 md:max-lg:text-[0.5625rem] md:max-lg:leading-[0.875rem] md:max-lg:tracking-[0.23px] 2xl:py-[7.5px] 2xl:px-1 2xl:rounded-[11.3px] 2xl:gap-1", styles?.className5)} data-component="link" href={d.href} rel="noopener noreferrer" target="_blank" title="WhatsApp Expert Guide">
              <svg className="w-auto h-3 block min-w-0 shrink-0 overflow-hidden align-middle text-color-020 max-md:h-2.5 focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              <span className="block min-w-0 overflow-hidden whitespace-nowrap text-nowrap">
                WhatsApp
              </span>
            </a>
            <a className={cn("flex min-w-0 py-[0.4375rem] px-[3.5px] rounded-[10.5px] justify-center items-center gap-[3.5px] overflow-hidden text-color-005 text-[0.625rem] font-extrabold leading-[0.9375rem] tracking-[0.25px] uppercase bg-primary shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] max-md:py-1.5 max-md:px-0.5 max-lg:rounded-xl max-md:gap-0.5 max-md:text-[0.5rem] max-md:leading-3 max-md:tracking-[inherit] md:max-lg:py-2 md:max-lg:px-1 md:max-lg:gap-1 md:max-lg:text-[0.5625rem] md:max-lg:leading-[0.875rem] md:max-lg:tracking-[0.23px] 2xl:py-[7.5px] 2xl:px-1 2xl:rounded-[11.3px] 2xl:gap-1", styles?.className6)} data-component="link" href={d.href2} title="Book Expedition">
              <svg className="w-auto h-[0.6875rem] block min-w-0 shrink-0 overflow-hidden align-middle max-md:h-2.5 focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px]" data-component="icon" aria-hidden="true" fill="none" height="10" stroke="currentColor" viewBox="0 0 24 24" width="10" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                <path d="M20 3v4" />
                <path d="M22 5h-4" />
                <path d="M4 17v2" />
                <path d="M5 18H3" />
              </svg>
              <span className="block min-w-0 overflow-hidden whitespace-nowrap text-nowrap">
                Book Now
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
