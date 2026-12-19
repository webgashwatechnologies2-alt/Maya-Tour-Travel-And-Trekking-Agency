import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import ExploreSection from "../sections/explore-section";

export const metadata: Metadata = {
  title: "Terms & Conditions | Maya Tours",
  description:
    "Read the terms that apply to enquiries, bookings, and travel services arranged by Maya Tours.",
};

const contents = [
  { id: "using-this-site", label: "Using this website" },
  { id: "booking", label: "Enquiries and bookings" },
  { id: "payments", label: "Pricing and payments" },
  { id: "itineraries", label: "Itineraries and changes" },
  { id: "traveller-responsibilities", label: "Traveller responsibilities" },
  { id: "mountain-travel", label: "Mountain travel and safety" },
  { id: "third-parties", label: "Third-party services" },
  { id: "cancellations", label: "Cancellations and refunds" },
  { id: "unforeseen-events", label: "Unforeseen events" },
  { id: "liability", label: "Responsibility and liability" },
  { id: "privacy", label: "Privacy and changes to these terms" },
];

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="bg-[#f7f7f3] text-[#173329]">
        <section className="relative isolate overflow-hidden px-5 pb-16 pt-36 sm:px-8 sm:pb-20 lg:px-12">
          <img
            src="/assets/cloned/images/heorbaner3.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b211d]/90 via-[#102b24]/80 to-[#102b24]/55" />
          <div className="mx-auto max-w-7xl">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium text-white/70">
              <a href="/" className="transition hover:text-white">Home</a>
              <span className="mx-2 text-[#dfbd70]">/</span>
              <span className="text-white">Terms &amp; Conditions</span>
            </nav>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#e7c576]">
              Clear expectations for every journey
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Please read these terms before booking a trip or using this website. They explain how we work together to plan your journey.
            </p>
            <p className="mt-6 text-xs font-medium text-white/65">
              Last updated: 2 December 2026
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12 lg:px-12">
          <aside className="h-fit rounded-2xl border border-[#e4e7df] bg-white p-6 shadow-[0_12px_35px_rgba(16,45,34,0.05)] lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a88639]">
              On this page
            </p>
            <nav aria-label="Terms sections" className="mt-4">
              <ol className="space-y-1">
                {contents.map((item, index) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex gap-3 rounded-lg px-2 py-2 text-sm leading-5 text-[#68766e] transition hover:bg-[#f7f7f3] hover:text-[#173329] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a88639]"
                    >
                      <span className="shrink-0 text-xs font-semibold text-[#a88639]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0">
            <div className="mb-8 rounded-2xl border border-[#e5dfce] bg-[#f2efe5] p-5 text-sm leading-6 text-[#59675f] sm:p-6">
              These terms describe general conditions for using our website and arranging travel with Maya Tours. Your written itinerary, booking confirmation, and any trip-specific conditions will also apply. If anything is unclear, please contact us before making a booking.
            </div>

            <div className="space-y-5">
              <article id="using-this-site" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">1. Using this website</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  By using this website, you agree to use it lawfully and not to disrupt its operation, attempt unauthorised access, or misuse its content. Website descriptions, photographs, prices, and availability are provided for general information and may change. A website enquiry does not itself confirm a booking.
                </p>
              </article>

              <article id="booking" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">2. Enquiries and bookings</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  To help us plan, please provide accurate details such as your dates, group size, preferences, and any relevant accessibility or health considerations. We will confirm the services, inclusions, exclusions, price, payment schedule, and any special conditions in writing. Your booking is confirmed only when we have accepted it and sent written confirmation; any required advance payment must be made as stated in that confirmation.
                </p>
              </article>

              <article id="payments" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">3. Pricing and payments</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Prices and inclusions are those shown in your written quote or booking confirmation. Unless expressly included, costs such as personal expenses, optional activities, permits, travel to the meeting point, and services not listed in your itinerary are your responsibility. Please follow the payment dates and methods provided with your booking. If a payment is overdue, contact us promptly so we can discuss the available options.
                </p>
              </article>

              <article id="itineraries" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">4. Itineraries and changes</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Mountain conditions, road access, weather, local regulations, and operational requirements can affect an itinerary. Where a change is needed, we will make reasonable efforts to inform you and discuss a suitable alternative. Any change requested by you may affect the price or availability and should be agreed with us in writing. We cannot guarantee conditions or services that are outside our control.
                </p>
              </article>

              <article id="traveller-responsibilities" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">5. Traveller responsibilities</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  You are responsible for providing accurate information, arriving at agreed times and meeting points, following reasonable instructions from guides and service providers, and treating local people, wildlife, and the environment with respect. You should carry valid identification and any permits or documents required for your journey. Please tell us before booking about health, mobility, dietary, or other needs that could affect your participation.
                </p>
              </article>

              <article id="mountain-travel" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">6. Mountain travel and safety</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Trekking and travel in remote or high-altitude areas involve inherent risks, including changing weather, difficult terrain, altitude effects, and limited access to medical care or communications. Choose an experience suited to your health and ability, follow guide and safety instructions, and seek medical advice if you have concerns before travelling. We may recommend or require a change to an activity when conditions or safety considerations make it unsuitable.
                </p>
              </article>

              <article id="third-parties" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">7. Third-party services</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Some arrangements may involve independent providers such as accommodation, transport operators, or activity hosts. Their services may be subject to their own terms and availability. Where a provider is responsible for a service, we will communicate relevant information available to us and assist with coordination where reasonably possible.
                </p>
              </article>

              <article id="cancellations" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">8. Cancellations and refunds</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Cancellation, rescheduling, and refund terms can depend on the trip, timing, and third-party commitments. The applicable terms will be shared in your written quote or booking confirmation. Please review them before paying and contact us as soon as possible if your plans change. Nothing in these terms limits any rights you may have under applicable law.
                </p>
              </article>

              <article id="unforeseen-events" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">9. Unforeseen events</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Events beyond reasonable control, including severe weather, natural events, road closures, government restrictions, strikes, or safety concerns, may disrupt or prevent a trip. If this happens, we will communicate with you and discuss practical alternatives based on the circumstances and the terms of your booking.
                </p>
              </article>

              <article id="liability" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">10. Responsibility and liability</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  We aim to provide the services described in your confirmed itinerary with reasonable care. To the extent permitted by applicable law, we are not responsible for loss or disruption caused by inaccurate information you provide, failure to follow safety guidance, or events and services outside our reasonable control. These terms do not exclude or restrict liability where doing so would be unlawful, or affect rights that cannot legally be excluded.
                </p>
              </article>

              <article id="privacy" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">11. Privacy and changes to these terms</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  We use the information you share to respond to enquiries and coordinate travel arrangements. Please avoid sending sensitive personal information unless it is needed to plan your trip. We may update these terms from time to time; the version on this page applies to website use from its publication date. Any terms already agreed for a confirmed booking will be handled in accordance with that booking and applicable law.
                </p>
              </article>
            </div>

            <section className="mt-8 rounded-2xl bg-[#173329] p-6 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e7c576]">
                Questions about your booking?
              </p>
              <h2 className="mt-3 text-2xl font-semibold">We’re happy to clarify.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
                Contact us before booking if you would like to discuss any of these terms or need clarification about your itinerary.
              </p>
              <div className="mt-6 flex flex-col gap-3 text-sm font-medium sm:flex-row">
                <a
                  href="mailto:info@mayatourtravelandtrekkingagency.com"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#d2b15f] px-5 text-[#173329] transition hover:bg-[#e2c779]"
                >
                  Email our team
                </a>
                <a
                  href="tel:+919805607017"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 transition hover:bg-white/10"
                >
                  Call +91 98056 07017
                </a>
                <a
                  href="tel:+918628840599"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 transition hover:bg-white/10"
                >
                  Call +91 86288 40599
                </a>
              </div>
            </section>
          </div>
        </section>
      </main>
      <footer aria-label="Site footer" className="border-t border-[#e7e9e2] bg-white">
        <ExploreSection />
      </footer>
    </>
  );
}
