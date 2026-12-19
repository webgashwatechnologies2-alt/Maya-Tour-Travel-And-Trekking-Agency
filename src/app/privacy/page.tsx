import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import ExploreSection from "../sections/explore-section";

export const metadata: Metadata = {
  title: "Privacy Policy | Maya Tours",
  description:
    "Learn what information Maya Tours may receive, how it is used, and how to contact us about your privacy.",
};

const sections = [
  { id: "information", title: "Information you provide" },
  { id: "use", title: "How we use information" },
  { id: "whatsapp", title: "Enquiries and WhatsApp" },
  { id: "sharing", title: "When information may be shared" },
  { id: "retention", title: "How long information is kept" },
  { id: "technical-data", title: "Technical data and cookies" },
  { id: "your-choices", title: "Your choices and requests" },
  { id: "security", title: "Security and external links" },
  { id: "updates", title: "Updates to this policy" },
];

export default function PrivacyPage() {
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
              <span className="text-white">Privacy Policy</span>
            </nav>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#e7c576]">
              Your information, treated thoughtfully
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              This page explains what information may be involved when you browse our website or contact us about a journey.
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
            <nav aria-label="Privacy policy sections" className="mt-4">
              <ol className="space-y-1">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex gap-3 rounded-lg px-2 py-2 text-sm leading-5 text-[#68766e] transition hover:bg-[#f7f7f3] hover:text-[#173329] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a88639]"
                    >
                      <span className="shrink-0 text-xs font-semibold text-[#a88639]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0">
            <div className="mb-8 rounded-2xl border border-[#e5dfce] bg-[#f2efe5] p-5 text-sm leading-6 text-[#59675f] sm:p-6">
              Maya Tours is a travel and trekking business based in Shimla, Himachal Pradesh, India. This policy describes how information may be handled when you browse this website, contact our team, or make travel arrangements. External services such as WhatsApp have their own privacy policies and practices.
            </div>

            <div className="space-y-5">
              <article id="information" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">1. Information you provide</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  If you contact us or enquire about a trip, you may choose to provide details such as your name, phone number, email address, travel dates, group size, destination, preferences, and the contents of your message. Please share only information that is relevant to your enquiry. Avoid sending sensitive personal details unless they are necessary for arranging your trip.
                </p>
              </article>

              <article id="use" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">2. How we use information</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  Information you share may be used to respond to questions, discuss availability and itineraries, prepare or manage a booking, coordinate requested travel services, and communicate important updates about your plans. We may also use relevant information to maintain business records and meet applicable legal obligations.
                </p>
              </article>

              <article id="whatsapp" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">3. Enquiries and WhatsApp</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  When you submit an enquiry form, the details are sent to Maya Tours by email through our website hosting and email providers so we can respond. WhatsApp links remain available as a separate contact option; information is sent to WhatsApp only if you choose to send a message there, and WhatsApp processes it under its own terms and privacy policy. You can also contact us by phone or email.
                </p>
              </article>

              <article id="sharing" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">4. When information may be shared</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  We may share information relevant to your requested arrangements with travel service providers, such as accommodation or transport providers, when needed to coordinate those services. Information may also be handled by communications, website hosting, or other service providers supporting the operation of our business. We do not describe these providers as having the same privacy practices as Maya Tours; their own terms may apply. We may disclose information where required by law.
                </p>
              </article>

              <article id="retention" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">5. How long information is kept</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  We keep information for as long as reasonably needed to respond to your enquiry, provide or administer a requested service, maintain relevant records, and meet legal or business requirements. The period can vary depending on the nature of the information and the reason it was provided.
                </p>
              </article>

              <article id="technical-data" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">6. Technical data and cookies</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  When you visit a website, its hosting provider or technical services may process basic connection information, such as an IP address, browser or device details, and requested pages, to deliver and protect the site. Enquiry forms use a server-side PHP endpoint to send the details you submit to Maya Tours by email. Your browser may also store technical data as part of normal website operation. Your browser settings can help you manage cookies and similar storage, though changing them may affect how some sites work.
                </p>
              </article>

              <article id="your-choices" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">7. Your choices and requests</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  You can choose what information to include when contacting us. You may contact us to ask about information you have shared, or request that it be corrected or deleted where applicable. We may need to retain some information to complete a service, keep required records, or comply with law. We will handle requests in accordance with applicable requirements.
                </p>
              </article>

              <article id="security" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">8. Security and external links</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  We take reasonable care when handling information, but no website, messaging service, or method of electronic communication can be guaranteed completely secure. This website may link to third-party services. We are not responsible for the privacy practices or content of external sites, so please review their policies before sharing information with them.
                </p>
              </article>

              <article id="updates" className="scroll-mt-28 rounded-2xl border border-[#e7e9e2] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">9. Updates to this policy</h2>
                <p className="mt-4 text-sm leading-7 text-[#68766e]">
                  We may update this policy if our website or information practices change. The latest version will be published on this page with its updated date.
                </p>
              </article>
            </div>

            <section className="mt-8 rounded-2xl bg-[#173329] p-6 text-white sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e7c576]">
                Privacy questions
              </p>
              <h2 className="mt-3 text-2xl font-semibold">Contact Maya Tours.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">
                For questions or requests about information you have shared with us, please get in touch.
              </p>
              <div className="mt-6 flex flex-col gap-3 text-sm font-medium sm:flex-row">
                <a
                  href="mailto:info@mayatourtravelandtrekkingagency.com?subject=Privacy%20request"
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
