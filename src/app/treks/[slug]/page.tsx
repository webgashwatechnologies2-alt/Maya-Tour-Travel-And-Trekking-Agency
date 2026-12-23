
import TrekPage from "../components/TrekPage";
import { treks, trekImages } from "../trek-data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(treks).map((slug) => ({ slug }));
}

export default async function TrekRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trekData = treks[slug];

  if (!trekData) notFound();

  return (
    <TrekPage
      trekData={{
        ...trekData,
        images: trekImages[slug],
      }}
    />
  );
}
