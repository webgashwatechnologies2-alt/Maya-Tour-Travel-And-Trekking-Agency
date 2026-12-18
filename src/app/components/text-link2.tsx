import type { TextLink2Styles } from "../_styles";
import { cn } from "../../lib/utils";
export type TextLink2Data = {
  label: string;
};
/** A text link. */
export default function TextLink2({
  d,
  styles,
  isActive,
  onSelect,
}: {
  d: TextLink2Data;
  styles: TextLink2Styles;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      className={cn("border border-solid block min-w-0 py-[0.4375rem] px-3.5 rounded-full text-[0.6875rem] font-bold leading-3.5 tracking-[0.53px] text-center uppercase cursor-pointer max-lg:py-2 max-lg:px-4 max-lg:text-xs max-lg:leading-4 max-lg:tracking-[0.6px] 2xl:py-[7.5px] 2xl:px-[0.9375rem] 2xl:leading-[0.9375rem] 2xl:tracking-[0.56px]", styles.className)}
      data-component="button"
    >
      {d.label}
    </button>
  );
}
