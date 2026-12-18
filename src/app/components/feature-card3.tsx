import type { FeatureCard3Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type FeatureCard3Data = {
  href: string;
  alt: string;
  imgSrc: string;
  label: string;
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard3({ d, styles }: { d: FeatureCard3Data; styles: FeatureCard3Styles }) {
  return (
    <a
      className={cn(
        "group flex w-full min-w-0 items-center gap-3 rounded-2xl border p-3 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[#c9a84c]/60 hover:shadow-[0_8px_20px_rgba(26,45,36,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c9a84c] sm:gap-4 sm:p-3.5",
        styles.className,
      )}
      data-component="link"
      href={d.href}
    >
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-[#e7ece8] sm:h-14 sm:w-14">
        <img className="h-full w-full object-cover transition duration-300 group-hover:scale-105" data-component="image" alt={d.alt} height="400" loading="lazy" src={d.imgSrc} width="600" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#10241f]/20 to-transparent" />
      </div>
      <div className="min-w-0 flex-1">
        <span className={cn("inline text-[0.5625rem] font-bold leading-3 tracking-[0.1em] uppercase", styles.className2)}>
          {d.label}
        </span>
        <h4 className={cn("mt-1 line-clamp-1 font-body text-sm font-bold leading-5 sm:text-base", styles.className3)} data-component="heading">
          {d.title}
        </h4>
        <p className={cn("mt-1 line-clamp-2 whitespace-normal text-xs leading-[1.05rem]", styles.className4)}>
          {d.description}
        </p>
      </div>
      <div className={cn("shrink-0 transition-transform duration-200 group-hover:translate-x-0.5", styles.className5)}>
        <svg className="h-4 w-4" data-component="icon" aria-hidden="true" fill="none" height="16" stroke="currentColor" viewBox="0 0 24 24" width="16" xmlns="http://www.w3.org/2000/svg" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </div>
    </a>
  );
}
