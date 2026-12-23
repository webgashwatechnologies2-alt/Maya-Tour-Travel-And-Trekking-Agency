import type { Metadata } from "next";
import TrekPage from "../treks/components/TrekPage";

export const metadata: Metadata = {
  title: "Winter Spiti Road Trip 2026–27 | Maya Tours",
  description:
    "Explore the 7-night, 8-day Delhi-to-Delhi Winter Spiti route through Shimla, Kinnaur, Chitkul, Tabo, Kaza, and Kalpa. Winter access is condition-dependent.",
};

const winterSpitiData = {
  kind: "tour" as const,
  name: "Winter Spiti Road Trip 2026–27",
  region: "Kinnaur & Spiti",
  duration: "7 Nights / 8 Days · Delhi to Delhi",
  price: "Price on request",
  altitude: "High-altitude Himalayan route",
  distance: "Delhi – Shimla – Kinnaur – Spiti – Kalpa – Delhi",
  difficulty: "Winter road trip · conditions vary",
  bestTime: "Winter 2026–27",
  description:
    "A Delhi-to-Delhi winter road trip through Shimla, Kinnaur, and Spiti, with planned stops in Kufri, Sarahan or Rampur, Sangla, Rakcham, Chitkul, Nako, Gue, Tabo, Dhankar, Kaza, and Kalpa. The route and package outline are adapted from the latest supplied Winter Spiti 26–27 PDF. Winter access and schedules can change; confirm Maya Tours' final inclusions, price, and availability before booking.",
  tags: [
    "7 Nights / 8 Days",
    "Kinnaur & Spiti",
    "Delhi to Delhi",
    "Winter 2026–27",
  ],
  itinerary: [
    {
      day: "Day 0",
      title: "Delhi to Shimla",
      description:
        "Board the overnight Volvo from Delhi to Shimla. Reporting point and departure details are shared before the trip. The PDF lists this as Day 0.",
      highlights: ["Overnight Volvo", "Delhi to Shimla"],
    },
    {
      day: "Day 1",
      title: "Shimla, Kufri, Narkanda & Sarahan / Rampur",
      description:
        "Arrive in Shimla; breakfast is self-paid. Visit Kufri, where optional adventure activities cost extra and depend on availability. Continue via Narkanda towards Sarahan or Rampur with scenic stops. Check in for the night.",
      highlights: ["Kufri", "Narkanda", "Sarahan / Rampur"],
    },
    {
      day: "Day 2",
      title: "Sarahan / Rampur to Chitkul",
      description:
        "If starting from Sarahan, visit Bhimakali Temple subject to opening hours and access. Drive towards Kinnaur, stopping in Sangla and Rakcham as time and road conditions allow. Reach Chitkul, explore the village, and stay overnight.",
      highlights: ["Bhimakali Temple, if accessible", "Sangla and Rakcham", "Chitkul"],
    },
    {
      day: "Day 3",
      title: "Chitkul to Tabo via Nako & Gue",
      description:
        "Drive towards Tabo, stopping at Khab Sangam and Nako. Visit Gue Monastery only if road access and opening conditions permit. Check in at Tabo for the night.",
      highlights: ["Khab Sangam", "Nako", "Gue Monastery, if accessible"],
    },
    {
      day: "Day 4",
      title: "Tabo, Dhankar & Kaza",
      description:
        "Take a morning walk and visit Tabo Monastery and caves where accessible. Explore Dhankar Monastery; Dhankar Lake is optional and may not be feasible in winter. Stop at Lingti Waterfall only if safe, then continue to Kaza for the night.",
      highlights: ["Tabo Monastery and caves", "Dhankar Monastery", "Lingti Waterfall, if accessible"],
    },
    {
      day: "Day 5",
      title: "Kaza & nearby sightseeing",
      description:
        "Explore Kaza and nearby sights. Planned stops may include Key Monastery, Kibber, Langza, Hikkim, and Komic, depending on daylight, road, and weather conditions. Return to Kaza for the night.",
      highlights: ["Kaza", "Key Monastery and Kibber, if accessible", "Langza, Hikkim and Komic, if accessible"],
    },
    {
      day: "Day 6",
      title: "Kaza to Kalpa",
      description:
        "Drive towards Kalpa with scenic stops as conditions allow. Arrive by evening and check in for the final hotel night. Kinnaur Kailash views depend on visibility.",
      highlights: ["Spiti to Kinnaur drive", "Scenic stops, as conditions allow", "Kalpa"],
    },
    {
      day: "Day 7",
      title: "Kalpa to Shimla to Delhi",
      description:
        "After breakfast, drive to Shimla and board the return Volvo to Delhi. Arrival is expected the following morning, subject to traffic and road conditions; keep onward plans flexible.",
      highlights: ["Kalpa to Shimla", "Return overnight Volvo", "Delhi arrival next morning, subject to conditions"],
    },
  ],
  highlights: [
    {
      icon: "mountain",
      title: "Kinnaur & Chitkul",
      description:
        "Travel through Sarahan or Rampur, Sangla, and Rakcham to Chitkul as road and weather conditions allow.",
    },
    {
      icon: "temple",
      title: "Tabo & Dhankar",
      description:
        "Explore the monasteries, Tabo Caves, and Dhankar area where winter access permits.",
    },
    {
      icon: "camera",
      title: "Kaza & Kalpa",
      description:
        "Spend time in Kaza and nearby villages, then enjoy Kalpa and Kinnaur Kailash views when visible.",
    },
    {
      icon: "eye",
      title: "Locally guided winter route",
      description:
        "A planned Delhi-to-Delhi road trip with local support; stops and route may change for safety.",
    },
  ],
  included: [
    "Delhi–Shimla–Delhi Volvo transfers for groups up to 12, plus local road transport according to the final group and vehicle plan.",
    "Local vehicle for the road trip and planned sightseeing, subject to the confirmed vehicle plan.",
    "Shared accommodation listed in the PDF: Sarahan / Rampur, Chitkul, Tabo, Kaza (2 nights), and Kalpa.",
    "Meals as per the confirmed package plan; breakfast on arrival in Shimla is self-paid.",
    "Trip captain / local on-ground assistance and a basic first-aid kit.",
    "Planned sightseeing where access, weather, and road conditions permit.",
  ],
  excluded: [
    "Breakfast on arrival in Shimla, lunches, snacks, beverages, and personal food expenses unless confirmed as included.",
    "Optional Kufri adventure activities, entry fees, permits, shopping, tips, travel insurance, and personal medicines.",
    "Additional expenses caused by weather or road disruption, and any service not listed in the final inclusions.",
    "Extra buffer-day accommodation, meals, or transport; confirm the current cost with Maya Tours.",
  ],
  packingList: [
    {
      category: "Winter clothing",
      items: [
        "Warm insulated layers suitable for cold winter conditions",
        "Comfortable footwear for winter road-trip stops and short walks",
        "Personal toiletries and any prescribed medicines",
      ],
    },
    {
      category: "Travel essentials",
      items: [
        "Keep your travel documents and trip reporting details accessible",
        "Carry a power bank, reusable water bottle, and personal road-trip snacks",
        "Keep onward travel flexible in case winter roads affect timings",
      ],
    },
  ],
  fitness: [
    "Winter road access can change because of snow, ice, landslides, or administrative restrictions; the route may be reordered or stops skipped.",
    "Dhankar Lake may not be feasible in winter. Optional Kufri activities depend on availability and are payable separately.",
    "Keep onward travel flexible; the return Volvo is expected to reach Delhi the following morning, subject to road and traffic conditions.",
    "Confirm the final vehicle plan, accommodation, meal count, and any additional buffer-day arrangements before booking.",
  ],
  seasons: [
    {
      title: "Winter 2026–27",
      text: "Winter access depends on road, weather, and administrative conditions. Confirm the latest route and departure details before travelling.",
    },
  ],
  faqs: [
    {
      question: "Will every stop on the itinerary be visited?",
      answer:
        "No. Snow, ice, landslides, or official restrictions may affect access to Chitkul, Nako, Gue, Dhankar Lake, Lingti Waterfall, and high-altitude villages. Stops may be skipped or reordered for safety.",
    },
    {
      question: "Are snowfall or all optional activities guaranteed?",
      answer:
        "No. Snowfall and stargazing are not guaranteed. Kufri adventure activities are optional, cost extra, and depend on availability and conditions.",
    },
    {
      question: "Why does the PDF show Day 0 and Day 1–7 for an 8-day trip?",
      answer:
        "The itinerary labels the overnight Delhi-to-Shimla transfer as Day 0, followed by Days 1–7, and states 7 Nights / 8 Days. Confirm the exact overnight and bus-arrival timing with Maya Tours before booking.",
    },
    {
      question: "Are the PDF prices and booking details valid for Maya Tours?",
      answer:
        "The supplied PDF names Adventurers Adda. Its prices, payment instructions, and booking terms are not shown as Maya Tours' terms. Contact Maya Tours to confirm current prices, availability, inclusions, and booking conditions.",
    },
    {
      question: "What meals and accommodation are included?",
      answer:
        "The PDF lists shared stays in Sarahan / Rampur, Chitkul, Tabo, Kaza, and Kalpa, and says meals follow the confirmed package plan. Shimla arrival breakfast is self-paid; confirm the current room-sharing and meal details with Maya Tours.",
    },
  ],
  otherTreks: [],
  galleryTitle: "Winter Spiti road trip",
  images: {
    main: "/assets/cloned/images/winterspitimain.webp",
    leftTop: "/assets/cloned/images/winterspiti2.webp",
    leftBottom: "/assets/cloned/images/winterspiti3.webp",
    right: "/assets/cloned/images/winterspiti4.webp",
  },
};

export default function WinterSpitiPage() {
  return <TrekPage trekData={{ ...winterSpitiData, insurancePrice: 500, insuranceDistance: "As per itinerary (road expedition)" }} />;
}

