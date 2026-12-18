"use client";

import TrekPage from "../components/TrekPage";
import { treks, trekImages } from "../trek-data";

export default function Page() {
  const slug = "seven-lakes-with-indrahar-pass";
  const trekData = treks[slug];
  return <TrekPage trekData={{ ...trekData, images: trekImages[slug] }} />;
}
