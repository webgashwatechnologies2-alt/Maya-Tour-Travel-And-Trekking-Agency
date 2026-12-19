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
    <a
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#faf7f0] shadow-[0_20px_45px_rgba(4,22,16,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d7b25d]/80 hover:shadow-[0_28px_60px_rgba(4,22,16,0.42)]",
        styles?.className,
      )}
      data-component="link"
      href={d.href}
    >
      <div className="relative aspect-[16/10] min-w-0 overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          data-component="image"
          alt={d.alt}
          height="400"
          src={d.imgSrc}
          width="640"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d241d]/70 via-[#0d241d]/10 to-transparent" />
        <span
          className={cn(
            "absolute left-4 top-4 inline-flex items-center rounded-full border border-white/25 bg-[#0f2b23]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f5e6be] backdrop-blur-md shadow-sm",
            styles?.className2,
          )}
        >
          {d.label}
        </span>
        <span
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#d7b25d] text-[#10241f] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-white"
          aria-hidden="true"
        >
          <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24">
            <path d="M7 17 17 7M7 7h10v10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9" />
          </svg>
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a87b29]">
            Private escape
          </p>
          <h4
            className="mt-1.5 font-body text-lg font-semibold leading-snug text-[#153f32] sm:text-xl"
            data-component="heading"
          >
            {d.title}
          </h4>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#5f584f]">
            {d.description}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[#e8e2d5] pt-3 text-[11px] font-semibold text-[#153f32]">
          <span>Curated for two</span>
          <span className="inline-flex items-center gap-1 text-[#a87b29] transition-transform duration-300 group-hover:translate-x-1">
            Explore <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </a>
  );
}
