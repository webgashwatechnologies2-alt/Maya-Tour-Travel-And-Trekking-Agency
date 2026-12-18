import type { Metadata } from "next";
import ServiceLandingPage from "../components/service-landing-page";

export const metadata: Metadata = {
  title: "Taxi Booking in Himachal Pradesh | Maya Tours",
  description:
    "Plan comfortable point-to-point rides, local sightseeing, and multi-day journeys across Himachal Pradesh with Maya Tours.",
};

export default function TaxiBookingPage() {
  return (
    <ServiceLandingPage
      bookingType="taxi"
      name="Taxi booking"
      eyebrow="Himachal, on your own terms"
      title="The road is part of the adventure."
      description="Plan comfortable rides across Himachal, from point-to-point transfers to scenic multi-day routes. Tell us where you’re headed and we’ll help you plan the journey."
      heroImage="/assets/cloned/images/bikeshero.jpg"
      heroImageAlt="A winding mountain road crossing a wide Himalayan valley"
      detailLabel="Pickup and route"
      optionsTitle="One journey, many ways to explore"
      features={[
        {
          title: "Plan around your route",
          description: "Share your pickup, destinations, and preferred travel dates.",
        },
        {
          title: "Options for your group",
          description: "Discuss suitable vehicle options for your group and itinerary.",
        },
        {
          title: "Local travel support",
          description: "Get help coordinating the details of your Himachal journey.",
        },
      ]}
      options={[
        {
          title: "Point-to-point rides",
          description: "Plan a direct ride between your chosen pickup and destination.",
          image: "/assets/cloned/images/shimlahd.webp",
          imageAlt: "Himalayan hills around Shimla",
        },
        {
          title: "Local sightseeing",
          description: "Build a day of local stops around the places you want to explore.",
          image: "/assets/cloned/images/manaliiamge.webp",
          imageAlt: "Mountain scenery near Manali",
        },
        {
          title: "Multi-day journeys",
          description: "Discuss a route that connects the valleys and towns on your itinerary.",
          image: "/assets/cloned/images/sptroadtrip.webp",
          imageAlt: "A scenic road trip route through the Himalayas",
        },
      ]}
    />
  );
}
