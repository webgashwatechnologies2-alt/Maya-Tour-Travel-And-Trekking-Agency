export type ListRowData = {
  text: string;
};
/** A list row. */
export default function ListRow({ d }: { d: ListRowData }) {
  return (
    <li style={{color: "white"}} className="flex min-w-0 items-center gap-[0.4375rem] max-lg:gap-2 2xl:gap-[7.5px]">
      <span className="block min-w-0 rounded-full bg-primary w-[5.25px] h-[5.25px] max-lg:w-1.5 max-lg:h-1.5 2xl:w-[5.63px] 2xl:h-[5.63px]" />
      {d.text}
    </li>
  );
}
