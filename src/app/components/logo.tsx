import type { ReactNode } from "react";
import type { LogoStyles } from "../_styles";
import { cn } from "../../lib/utils";
export type LogoData = {
  ariaLabel: string;
  href: string;
  ariahidden?: boolean | "true" | "false";
  fill: string;
  stroke?: string;
  xmlns?: string;
  strokeWidth?: string;
  strokeLinecap?: "butt" | "round" | "square" | "inherit";
  strokeLinejoin?: "miter" | "round" | "bevel" | "inherit";
  icon: ReactNode;
};
/** A logo. */
export default function Logo({ d, styles }: { d: LogoData; styles: LogoStyles }) {
  return (
    <a className={cn("border border-solid border-border flex min-w-0 rounded-full justify-center items-center bg-color-001 shadow-[var(--clr-1)_0px_0px_0px_0px,var(--clr-1)_0px_0px_0px_0px,var(--clr-8)_0px_1px_2px_0px] cursor-pointer w-[31.5px] h-[31.5px] max-lg:w-9 max-lg:h-9 2xl:w-[33.75px] 2xl:h-[33.75px]", styles.className)} data-component="link" aria-label={d.ariaLabel} href={d.href} rel="noopener noreferrer" target="_blank">
      <svg className="w-auto h-[0.9375rem] block min-w-0 overflow-hidden align-middle hover:text-color-003 hover:outline-color-003 hover:[text-decoration-color:var(--color-003)] focus:text-color-003 focus:outline-clr-62 focus:[outline-style:auto] focus:outline-[5px] focus:[text-decoration-color:var(--color-003)]" data-component="icon" aria-hidden={d.ariahidden} fill={d.fill} height="15" stroke={d.stroke} viewBox="0 0 24 24" width="15" xmlns={d.xmlns} strokeWidth={d.strokeWidth} strokeLinecap={d.strokeLinecap} strokeLinejoin={d.strokeLinejoin}>{d.icon}</svg>
    </a>
  );
}
