import type { ListRow2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type ListRow2Data = {
  href: string;
  label: string;
};
/** A list row. */
export default function ListRow2({ d, styles }: { d: ListRow2Data; styles: ListRow2Styles }) {
  return (
    <li className={cn("list-item", styles.className)}>
      <a className={cn("flex items-center gap-[5.3px] text-muted-foreground text-xs leading-[1.125rem] whitespace-nowrap text-nowrap cursor-pointer max-lg:gap-1.5 max-lg:leading-5 max-lg:[font-size:inherit] 2xl:gap-[0.35rem] 2xl:text-[0.8125rem] 2xl:leading-[1.1875rem]", styles.className2)} data-component="link" href={d.href}>
        <span className={cn("h-3.5 block min-w-0 shrink-0 overflow-hidden text-primary text-[0.6875rem] leading-3.5 max-lg:h-4 max-lg:text-xs max-lg:leading-4 2xl:h-[0.9375rem] 2xl:leading-[0.9375rem]", styles.className3)}>
          ›
        </span>
        <span className="block min-w-0 overflow-hidden hover:text-muted-foreground hover:outline-muted-foreground hover:[text-decoration-color:var(--muted-foreground)] focus:text-muted-foreground focus:outline-muted-foreground focus:[text-decoration-color:var(--muted-foreground)]">
          {d.label}
        </span>
      </a>
    </li>
  );
}
