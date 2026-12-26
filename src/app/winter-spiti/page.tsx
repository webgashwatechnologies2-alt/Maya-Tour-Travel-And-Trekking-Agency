
import type { Metadata } from "next";
import TrekPage from "../treks/components/TrekPage";

export const metadata: Metadata = {
  title: "Winter Spiti Road Trip 2026–27 | Maya Tours",
  description:
    "Experience the 7 Nights / 8 Days Winter Spiti Road Trip covering Shimla, Narkanda, Rakcham, Sangla, Chitkul, Nako, Tabo, Kaza and Kalpa. Starting January 2027.",
};

const winterSpitiData = {
  kind: "tour" as const,
  name: "Winter Spiti Road Trip 2026–27",
  region: "Kinnaur & Spiti",
  duration: "7 Nights / 8 Days",
  price: "₹38,999",
  altitude: "High-altitude Himalayan route",
  distance: "Shimla – Narkanda – Rakcham – Nako – Tabo – Kaza – Kalpa – Shimla",
  difficulty: "Winter Road Trip",
  bestTime: "January – March 2027",

  description:
    "Experience an unforgettable 7 Nights / 8 Days Winter Spiti Road Trip through the beautiful Himalayan landscapes of Shimla, Narkanda, Kinnaur and Spiti Valley. Explore Tanni Jubbar Lake, Sangla, Chitkul, Nako Lake, Dhankar Monastery, Tabo Monastery, Key Monastery, Kibber, Chicham Bridge and Kalpa. Travel with a Jimmy vehicle and a Gurkha as a supporting vehicle, enjoy a complimentary photoshoot by a content creator throughout the expedition, and experience premium amenities.",

  tags: [
    "7 Nights / 8 Days",
    "Winter Spiti 2026–27",
    "Jimmy Triple Sharing",
    "₹38,999",
    "January – March 2027",
  ],

  itinerary: [
    {
      day: "Day 1",
      title: "Shimla-Narkanda",
      description:
        "Begin your Himalayan expedition from Shimla and travel towards Narkanda. Enjoy the scenic mountain roads and visit the beautiful Tanni Jubbar Lake. Experience the peaceful surroundings and stunning Himalayan landscapes before continuing your stay in Narkanda.",
      highlights: [
        "Shimla to Narkanda",
        "Tanni Jubbar Lake",
        "Himalayan scenic views",
      ],
    },
    {
      day: "Day 2",
      title: "Narkanda to Rakcham",
      description:
        "Continue your journey from Narkanda towards Rakcham. Explore the beautiful Sangla Valley and visit Chitkul, known as the last village of India. Enjoy the breathtaking mountain scenery and traditional Himalayan village atmosphere.",
      highlights: [
        "Narkanda to Rakcham",
        "Sangla Valley",
        "Chitkul – Last Village of India",
      ],
    },
    {
      day: "Day 3",
      title: "Rakcham to Nako",
      description:
        "Depart from Rakcham and continue your expedition towards Nako. Visit the beautiful Nako Lake, surrounded by stunning Himalayan landscapes. Enjoy the peaceful atmosphere of this picturesque mountain village.",
      highlights: [
        "Rakcham to Nako",
        "Nako Lake",
        "Himalayan mountain landscapes",
      ],
    },
    {
      day: "Day 4",
      title: "Nako to Tabo",
      description:
        "Travel from Nako to Tabo and explore the region's rich Buddhist heritage. Visit the historic Dhankar Monastery and Tabo Monastery, known for their cultural and spiritual significance in the Spiti Valley.",
      highlights: [
        "Nako to Tabo",
        "Dhankar Monastery",
        "Tabo Monastery",
      ],
    },
    {
      day: "Day 5",
      title: "Tabo to Kaza",
      description:
        "Continue your journey from Tabo to Kaza. Explore the iconic Key Monastery and experience the local charm of Kaza. Visit Kibber village and the famous Chicham Bridge, surrounded by the spectacular landscapes of Spiti Valley.",
      highlights: [
        "Tabo to Kaza",
        "Key Monastery",
        "Local Kaza",
        "Kibber Village",
        "Chicham Bridge",
      ],
    },
    {
      day: "Day 6",
      title: "Buffer Day",
      description:
        "Enjoy a dedicated buffer day during your Winter Spiti expedition. This day is reserved within the itinerary to provide flexibility throughout the journey.",
      highlights: [
        "Buffer Day",
        "Flexible expedition schedule",
      ],
    },
    {
      day: "Day 7",
      title: "Kaza to Kalpa",
      description:
        "Depart from Kaza and travel towards the beautiful destination of Kalpa. Explore Kalpa Market and visit Reckongpeo Monastery. Enjoy the scenic surroundings and experience the beauty of the Kinnaur region.",
      highlights: [
        "Kaza to Kalpa",
        "Kalpa Market",
        "Reckongpeo Monastery",
      ],
    },
    {
      day: "Day 8",
      title: "Final Day - Kalpa to Shimla by 6 p.m.",
      description:
        "Conclude your memorable Winter Spiti expedition with the return journey from Kalpa to Shimla. Reach Shimla by 6 p.m., marking the end of your 7 Nights / 8 Days Himalayan road trip.",
      highlights: [
        "Kalpa to Shimla",
        "Arrival in Shimla by 6 p.m.",
        "End of the expedition",
      ],
    },
  ],

  highlights: [
    {
      icon: "mountain",
      title: "Explore Himalayan Landscapes",
      description:
        "Discover the scenic beauty of Shimla, Narkanda, Sangla, Rakcham, Chitkul, Nako and Kalpa throughout your expedition.",
    },
    {
      icon: "temple",
      title: "Monasteries & Cultural Heritage",
      description:
        "Explore Dhankar Monastery, Tabo Monastery, Key Monastery and Reckongpeo Monastery.",
    },
    {
      icon: "camera",
      title: "Complimentary Photoshoot",
      description:
        "Enjoy a free photoshoot by a content creator throughout the expedition and capture memorable moments of your Himalayan journey.",
    },
    {
      icon: "car",
      title: "Jimmy & Gurkha Support",
      description:
        "Travel with a Jimmy car and a Gurkha as a supporting vehicle throughout the expedition.",
    },
  ],

  included: [
    "Jimmy vehicle for the expedition.",
    "Gurkha car as a supporting vehicle.",
    "Complimentary photoshoot by a content creator throughout the expedition.",
    "Premium amenities.",
    "7 Nights / 8 Days expedition itinerary.",
  ],

  excluded: [],

  packingList: [],

  fitness: [],

  seasons: [
    {
      title: "Winter 2026–27",
      text:
        "Expedition batches start from 2nd January 2027 onwards and are available up to March 2027.",
    },
  ],

  faqs: [
    {
      question: "What is the duration of the Winter Spiti expedition?",
      answer:
        "The expedition is planned for 7 Nights and 8 Days, covering Shimla, Narkanda, Rakcham, Nako, Tabo, Kaza and Kalpa.",
    },
    {
      question: "What is the package price?",
      answer:
        "The package price is ₹38,999 on Jimmy triple-sharing basis.",
    },
    {
      question: "Which vehicles are provided during the expedition?",
      answer:
        "A Jimmy car is provided, with a Gurkha vehicle as the supporting vehicle.",
    },
    {
      question: "Is photography included in the package?",
      answer:
        "Yes. A complimentary photoshoot by a content creator is available throughout the expedition.",
    },
    {
      question: "When do the expedition batches start?",
      answer:
        "Batches start from 2nd January 2027 onwards and continue up to March 2027.",
    },
    {
      question: "Which places are covered during the expedition?",
      answer:
        "The itinerary covers Tanni Jubbar Lake, Sangla, Chitkul, Nako Lake, Dhankar Monastery, Tabo Monastery, Key Monastery, local Kaza, Kibber, Chicham Bridge, Kalpa Market and Reckongpeo Monastery.",
    },
    {
      question: "When does the expedition end?",
      answer:
        "The final day includes the return journey from Kalpa to Shimla, with arrival scheduled by 6 p.m.",
    },
  ],

  otherTreks: [],

  galleryTitle: "Winter Spiti Road Trip",

  images: {
    main: "/assets/cloned/images/winterspitimain.webp",
    leftTop: "/assets/cloned/images/winterspiti2.webp",
    leftBottom: "/assets/cloned/images/winterspiti3.webp",
    right: "/assets/cloned/images/winterspiti4.webp",
  },
};

export default function WinterSpitiPage() {
  return (
    <TrekPage
      trekData={{
        ...winterSpitiData,
        insurancePrice: 500,
        insuranceDistance: "As per itinerary (road expedition)",
      }}
    />
  );
}
