import type { Metadata } from "next";
import ServiceLandingPage from "../components/service-landing-page";

export const metadata: Metadata = {
  title: "Hotel Booking in Himachal Pradesh | Maya Tours",
  description:
    "Find a Himalayan stay that suits your destination, travel dates, and group with personalised hotel booking support from Maya Tours.",
};

export default function HotelBookingPage() {
  return (
    <ServiceLandingPage
      bookingType="hotel"
      name="hotel booking"
      eyebrow="Stay closer to the mountains"
      title="Find your kind of Himalayan stay."
      description="From a quiet mountain retreat to a convenient base for exploring, find stay options that fit the way you travel. Share your dates and preferences for a personalised recommendation."
      heroImage="/assets/cloned/images/hotelbookinghero.jpg"
      heroImageAlt="A welcoming mountain stay in Himachal Pradesh"
      detailLabel="Destination and stay style"
      optionsTitle="Find the right base for your trip"
      features={[
        {
          title: "Choose your stay style",
          description: "Tell us if you prefer a hotel, homestay, or a quieter mountain escape.",
        },
        {
          title: "Start with the location",
          description: "Explore options around the places you plan to visit.",
        },
        {
          title: "Check for your dates",
          description: "Our team can confirm availability and pricing for your stay.",
        },
      ]}
      options={[
        {
          title: "Shimla & the hills",
          description: "A comfortable base for exploring Shimla and its surrounding hills.",
          image: "/assets/cloned/images/shimlasnow.webp",
          imageAlt: "A snow-covered hillside near Shimla",
        },
        {
          title: "Manali & Kullu",
          description: "Find a stay that works for your time in the Kullu Valley.",
          image: "/assets/cloned/images/manaliiamge.webp",
          imageAlt: "Forest and mountains around Manali",
        },
        {
          title: "Spiti & beyond",
          description: "Ask about stays that suit your route through Himachal’s high country.",
          image: "/assets/cloned/images/sptvalley.webp",
          imageAlt: "A remote Himalayan valley in Spiti",
        },
      ]}
    />
  );
}
