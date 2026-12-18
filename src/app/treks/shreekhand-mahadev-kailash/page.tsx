"use client";

import TrekPage from "../components/TrekPage";
import { treks, trekImages } from "../trek-data";

export default function Page() {
  const slug = "shreekhand-mahadev-kailash";
  const trekData = treks[slug];
  return <TrekPage trekData={{ ...trekData, images: trekImages[slug] }} />;
}
