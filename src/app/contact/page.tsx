import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import ContactInquiryForm from "../components/contact-inquiry-form";
import ExploreSection from "../sections/explore-section";

export const metadata: Metadata = {
  title: "Contact Maya Tours | Plan Your Himachal Trip",
  description:
    "Talk to Maya Tours about Himachal holidays, trekking, taxi transfers, and stays. Get in touch with our Shimla-based travel team.",
};

const contactOptions = [
  {
    label: "Call our team",
    value: "+91 98056 07017",
    href: "tel:+919805607017",
    secondaryValue: "+91 86288 40599",
    secondaryHref: "tel:+918628840599",
    detail: "Speak with us about your travel plans.",
    icon: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
      </>
    ),
  },
  {
    label: "Email us",
    value: "info@mayatourtravelandtrekkingagency.com",
    href: "mailto:info@mayatourtravelandtrekkingagency.com",
    detail: "Send us your questions and preferences.",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    label: "Find our base",
    value: "Shimla, Himachal Pradesh",
    href: "https://maps.google.com/?q=Shimla%2C+Himachal+Pradesh",
    detail: "Local knowledge, rooted in the mountains.",
    icon: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
];

const waysWeCanHelp = [
  {
    number: "01",
    title: "Plan a Himachal getaway",
    description: "Talk through destinations, trip length, and the kind of journey you have in mind.",
  },
  {
    number: "02",
    title: "Find a trek or experience",
    description: "Ask about routes, seasons, and experiences for your group.",
  },
  {
    number: "03",
    title: "Arrange the details",
    description: "Get help enquiring about local stays, transfers, and custom itineraries.",
  },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="bg-[#f7f7f3] text-[#173329]">
        <section className="relative isolate flex min-h-[570px] items-center overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:min-h-[630px] lg:px-12">
          <img
            src="/assets/cloned/images/heorbaner3.webp"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b211d]/90 via-[#102b24]/75 to-[#102b24]/25" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b211d]/40 via-transparent to-[#0b211d]/25" />

          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium text-white/70">
                <a href="/" className="transition hover:text-white">Home</a>
                <span className="mx-2 text-[#dfbd70]">/</span>
                <span className="text-white">Contact</span>
              </nav>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#e7c576]">
                Your journey starts with a conversation
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-4xl">
                Let’s plan a little closer to the mountains.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Tell us what you’re dreaming of. Our Shimla-based team can help you explore treks, stays, transfers, and tailor-made Himachal journeys.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact-form"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#d2b15f] px-7 py-3 text-sm font-bold text-[#132c24] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e2c779]"
                >
                  Send us a message <span className="ml-2" aria-hidden="true">↓</span>
                </a>
                <a
                  href="https://wa.me/919805607017?text=Hi%20Maya%20Tours%2C%20I%20would%20like%20to%20plan%20a%20Himachal%20trip."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Chat on WhatsApp <span className="ml-2" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <aside className="hidden max-w-sm rounded-3xl border border-white/20 bg-[#112a23]/65 p-7 text-white shadow-2xl backdrop-blur-md sm:block lg:ml-auto lg:p-8">
              <span className="inline-flex rounded-full border border-[#e1c578]/35 bg-[#e1c578]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e7c576]">
                Local travel specialists
              </span>
              <h2 className="mt-5 text-2xl font-semibold leading-snug">
                Thoughtful advice for your kind of trip.
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Share your rough plans, even if you are still deciding where to go.
              </p>
              <div className="mt-7 space-y-4 border-t border-white/15 pt-5">
                {["Your destination ideas", "Dates and group size", "What you want to experience"].map((item, index) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-[#e7c576]">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section aria-label="Contact Maya Tours" className="relative z-10 mx-auto -mt-8 grid max-w-7xl gap-3 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
          {contactOptions.map((option) => {
            const cardClass = "group rounded-2xl border border-[#e9e9df] bg-white p-5 shadow-[0_12px_35px_rgba(16,45,34,0.07)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(16,45,34,0.12)] sm:p-6";
            const cardBody = (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f4f1e6] text-[#9d7d32] transition group-hover:bg-[#c9a84c] group-hover:text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {option.icon}
                  </svg>
                </span>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#a88639]">
                  {option.label}
                </p>
                {"secondaryHref" in option && option.secondaryHref ? (
                  <div className="mt-1 flex flex-col gap-0.5 text-base font-semibold text-[#173329]">
                    <a href={option.href} className="hover:text-[#846b30]">{option.value}</a>
                    <a href={option.secondaryHref} className="hover:text-[#846b30]">{option.secondaryValue}</a>
                  </div>
                ) : (
                  <p className="mt-1 break-words text-base font-semibold text-[#173329]">{option.value}</p>
                )}
                <p className="mt-1 text-sm leading-6 text-[#68766e]">{option.detail}</p>
              </>
            );
            return "secondaryHref" in option && option.secondaryHref ? (
              <div key={option.label} className={cardClass}>
                {cardBody}
              </div>
            ) : (
              <a
                key={option.label}
                href={option.href}
                target={option.href.startsWith("https://") ? "_blank" : undefined}
                rel={option.href.startsWith("https://") ? "noopener noreferrer" : undefined}
                className={cardClass}
              >
                {cardBody}
              </a>
            );
          })}
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mb-9 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
              Here to help you plan
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173329] sm:text-4xl">
              What can we help you with?
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {waysWeCanHelp.map((item) => (
              <article key={item.number} className="rounded-2xl border border-[#e4e7df] bg-white p-6 sm:p-7">
                <span className="text-sm font-bold text-[#ae8c3d]">{item.number}</span>
                <h3 className="mt-4 text-lg font-semibold text-[#173329]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#68766e]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact-form" className="scroll-mt-24 bg-[#eef0e9] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
                Get in touch
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173329] sm:text-4xl">
                Tell us what you have in mind.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#68766e]">
                Fill out the form and continue to WhatsApp to send your message. Our team can help you work out the details from there.
              </p>
              <div className="mt-8 rounded-2xl border border-[#dfe3d9] bg-white p-5">
                <p className="text-sm font-semibold text-[#173329]">Prefer a direct conversation?</p>
                <p className="mt-2 text-sm leading-6 text-[#68766e]">
                  Call us at{" "}
                  <a href="tel:+919805607017" className="font-semibold text-[#846b30] hover:text-[#173329]">
                    +91 98056 07017
                  </a>{" "}
                  or{" "}
                  <a href="tel:+918628840599" className="font-semibold text-[#846b30] hover:text-[#173329]">
                    +91 86288 40599
                  </a>{" "}
                  or email{" "}
                  <a href="mailto:info@mayatourtravelandtrekkingagency.com" className="font-semibold text-[#846b30] hover:text-[#173329]">
                    info@mayatourtravelandtrekkingagency.com
                  </a>.
                </p>
              </div>
              <p className="mt-5 text-xs leading-5 text-[#7b857e]">
                Your message opens in WhatsApp for you to review before sending.
              </p>
            </div>
            <ContactInquiryForm />
          </div>
        </section>
      </main>
      <footer aria-label="Site footer" className="border-t border-[#e7e9e2] bg-white">
        <ExploreSection />
      </footer>
    </>
  );
}
