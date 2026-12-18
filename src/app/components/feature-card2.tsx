import type { FeatureCard2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type FeatureCard2Data = {
  href: string;
  alt: string;
  imgSrc: string;
  label: string;
  title: string;
  description: string;
};
/** A feature card. */
export default function FeatureCard2({
  d,
  styles,
}: {
  d: FeatureCard2Data;
  styles?: FeatureCard2Styles;
}) {
  return (
    <a className={cn("group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-white/15 bg-[#f9f6ef] shadow-[0_18px_40px_rgba(5,31,23,0.24)] transition duration-300 hover:-translate-y-1.5 hover:border-[#d7b25d]/70 hover:shadow-[0_24px_50px_rgba(5,31,23,0.34)]", styles?.className)} data-component="link" href={d.href}>
      <div className="relative min-w-0 aspect-[16/10] overflow-hidden">
        <img className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.055]" data-component="image" alt={d.alt} height="400" src={d.imgSrc} width="640" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10241f]/55 via-transparent to-transparent" />
        <span className={cn("absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[0.5625rem] font-bold tracking-[0.1em] text-[#153f32] uppercase shadow-sm", styles?.className2)}>
          {d.label}
        </span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#d7b25d] text-[#153f32] transition duration-300 group-hover:rotate-45 group-hover:bg-white" aria-hidden="true">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24">
            <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
          </svg>
        </span>
      </div>
      <div className="min-w-0 flex-1 p-5 sm:p-6">
        <p className="mb-2 text-[0.5625rem] font-bold uppercase tracking-[0.16em] text-[#bd8732]">
          Private escape
        </p>
        <h4 className="font-body text-lg font-bold leading-6 text-[#153f32] sm:text-xl" data-component="heading">
          {d.title}
        </h4>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#716458]">
          {d.description}
        </p>
      </div>
    </a>
  );
}
