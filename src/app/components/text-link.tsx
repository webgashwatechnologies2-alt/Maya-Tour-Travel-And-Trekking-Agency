export type TextLinkData = {
  href: string;
  label: string;
};
export default function TextLink({ d }: { d: TextLinkData }) {
  return (
    <a
  className="block min-w-0 py-[0.4375rem] px-[10.5px] rounded-full text-white text-[0.5625rem] font-semibold leading-[0.875rem] tracking-[1.64px] uppercase cursor-pointer 2xl:py-[7.5px] 2xl:px-[11.3px] 2xl:text-[0.700rem] 2xl:leading-[0.9375rem] 2xl:tracking-[1.76px] hover:text-white"
  data-component="link"
  data-scroll-nav-link="true"
  href={d.href}
>
  {d.label}
</a>
  );
}
