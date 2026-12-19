import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import ExploreSection from "../sections/explore-section";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | Maya Tours",
  description:
    "Learn how to request a cancellation, reschedule a Maya Tours booking, or ask about a refund.",
};

const steps = [
  {
    number: "01",
    title: "Send us your request",
    description:
      "Email us with your name, booking reference, trip dates, and whether you are requesting a cancellation or a date change.",
  },
  {
    number: "02",
    title: "We check your booking terms",
    description:
      "We will review the cancellation conditions in your confirmation, the timing of your request, and any commitments already made to service providers.",
  },
  {
    number: "03",
    title: "We confirm the outcome",
    description:
      "We will respond with the applicable cancellation amount, any eligible refund, and the next steps for processing or rescheduling.",
  },
];

export default function RefundPage() {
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
              <span className="text-white">Refund Policy</span>
            </nav>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#e7c576]">
              Plans can change
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Cancellation &amp; Refund Policy
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Here’s how to contact us if your travel plans change, and what to expect when we review a cancellation or refund request.
            </p>
            <p className="mt-6 text-xs font-medium text-white/65">
              Last updated: 2 December 2026
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <aside className="h-fit rounded-2xl border border-[#e5dfce] bg-[#f2efe5] p-6 sm:p-8 lg:sticky lg:top-28">
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8e7134]">
                Important
              </span>
              <h2 className="mt-5 text-2xl font-semibold leading-snug">
                Check your booking confirmation first.
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#68766e]">
                Cancellation charges and refund eligibility can vary by trip, service provider, and how far in advance you contact us. The specific terms shared in your written quote or booking confirmation apply to your booking.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#68766e]">
                We do not apply one blanket cancellation percentage or refund timeline to every trip. Please review the terms before making payment, and ask us if you need clarification.
              </p>
            </aside>

            <div className="space-y-5">
              <article className="rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  How cancellation requests work
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  If you need to cancel, contact us as soon as possible by email so there is a written record of your request. Include your booking reference and the name used for the booking. We will confirm receipt and explain the cancellation terms that apply. A request to cancel or change dates is not complete until we have acknowledged it.
                </p>
              </article>

              <article className="rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Refund eligibility and amounts
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Any refund will be calculated under the terms provided for your booking. The amount may depend on when we receive your request, services already delivered, and non-recoverable costs or cancellation charges confirmed by independent providers. We will explain the calculation before processing an eligible refund. Nothing in this policy limits rights that cannot be excluded under applicable law.
                </p>
              </article>

              <article className="rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Changes, no-shows, and unused services
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Requests to reschedule are subject to availability, supplier conditions, and any price difference or change fee communicated before the change is confirmed. If you do not arrive, leave a trip early, or choose not to use part of a confirmed service, a refund is not automatic; the terms of your booking and applicable law will determine whether any amount is due.
                </p>
              </article>

              <article className="rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  Changes made by Maya Tours or disruption
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Weather, road access, safety considerations, government directions, and other events may affect a trip. If we need to change or cancel an arrangement, we will contact you to discuss practical alternatives and any refund or other remedy available under your booking terms and applicable law.
                </p>
              </article>

              <section aria-labelledby="refund-steps-heading" className="rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a88639]">
                  The process
                </p>
                <h2 id="refund-steps-heading" className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                  Requesting a cancellation or refund
                </h2>
                <ol className="mt-6 space-y-5">
                  {steps.map((step) => (
                    <li key={step.number} className="flex gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f4f1e6] text-xs font-bold text-[#9d7d32]">
                        {step.number}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold">{step.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#68766e]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-t border-[#e7e9e2] pt-5 text-sm leading-6 text-[#68766e]">
                  If a refund is approved, we will confirm the amount and processing details with you. The time it takes for funds to appear can depend on the payment method and financial institutions involved; we will share any available processing information when the refund is initiated.
                </p>
              </section>

              <section className="rounded-2xl bg-[#173329] p-6 text-white sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e7c576]">
                  Need help with a booking?
                </p>
                <h2 className="mt-3 text-2xl font-semibold">Talk to our team.</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
                  Send us your booking reference and we’ll help clarify the applicable cancellation or refund terms.
                </p>
                <div className="mt-6 flex flex-col gap-3 text-sm font-medium sm:flex-row">
                  <a
                    href="mailto:info@mayatourtravelandtrekkingagency.com?subject=Cancellation%20or%20refund%20request"
                    className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#d2b15f] px-5 text-[#173329] transition hover:bg-[#e2c779]"
                  >
                    Email a request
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
          </div>
        </section>
      </main>
      <footer aria-label="Site footer" className="border-t border-[#e7e9e2] bg-white">
        <ExploreSection />
      </footer>
    </>
  );
}
