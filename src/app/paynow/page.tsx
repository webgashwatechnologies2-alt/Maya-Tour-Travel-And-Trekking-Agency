import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import ExploreSection from "../sections/explore-section";
import PaymentDetails from "./payment-details";

export const metadata: Metadata = {
  title: "Pay Maya Tours | Secure Bank Transfer Details",
  description:
    "View Maya Tours bank transfer details and contact our team if you need help with a payment.",
};

export default function PayNowPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative isolate min-h-screen overflow-hidden bg-[linear-gradient(180deg,#edf7f7_0%,#fcfcf8_32%,#f4f8f1_100%)] text-[#15352f]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-24 h-64 bg-[radial-gradient(ellipse_at_top,rgba(177,219,226,0.4),transparent_70%)]"
        />
        <section className="relative px-4 pb-10 pt-32 sm:px-6 sm:pb-12 sm:pt-36 lg:px-8 lg:pt-36">
          <div className="mx-auto max-w-[1180px]">
            <header className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
              <div className="mx-auto flex max-w-[480px] items-center justify-center gap-4">
                <span aria-hidden="true" className="h-px flex-1 bg-[#9eafb1]" />
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-8 w-8 text-[#145b4d]"
                  aria-hidden="true"
                >
                  <path d="M12 3 19 6v5c0 4.6-2.9 8.3-7 10-4.1-1.7-7-5.4-7-10V6l7-3Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span aria-hidden="true" className="h-px flex-1 bg-[#9eafb1]" />
              </div>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#637c74]">
                Maya Tours · Secure payment
              </p>
              <h1 className="mt-2 text-[2rem] font-bold leading-tight tracking-[-0.035em] text-[#15243a] sm:text-[2.8rem]">
                Payment, <span className="text-[#1A493A]">made simple.</span>
              </h1>
              <p className="mx-auto mt-3 max-w-[660px] text-sm leading-6 text-[#53636b] sm:text-base sm:leading-7">
                Use the verified bank details below to transfer your payment. Please confirm the amount and booking reference with our team before making a transfer.
              </p>
            </header>

            <div className="grid items-start gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
              <PaymentDetails />

              <aside className="rounded-[26px] border border-[#e3ebe5] bg-white p-5 shadow-[0_20px_55px_rgba(16,65,49,0.1)] sm:p-7">
                <div className="inline-flex min-h-9 items-center gap-2 rounded-full bg-[#e8f7ed] px-3.5 text-xs font-bold uppercase tracking-[0.08em] text-[#08734f]">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M13.2 2.5 5.5 13h5.1l-.5 8.5L18.5 11h-5.2l-.1-8.5Z" />
                  </svg>
                  UPI payment
                </div>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#15243a] sm:text-[1.8rem]">
                  Scan to pay
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-[#5b6971]">
                  Scan with any UPI app. Before confirming, check that the recipient name is{" "}
                  <span className="font-bold text-[#24352f]">Rohit Kant.</span>
                </p>

                <a
                  href="/assets/payments/qrmaya.jpeg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open the full-size UPI payment QR code"
                  className="group relative mx-auto mt-4 block w-full max-w-[220px] rounded-[24px] bg-[#eff9f2] p-2.5 transition hover:shadow-[0_10px_28px_rgba(10,108,71,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a8a5d]"
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -left-1 -top-1 h-5 w-5 rounded-tl-xl border-l-2 border-t-2 border-[#19a968]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -right-1 -top-1 h-5 w-5 rounded-tr-xl border-r-2 border-t-2 border-[#19a968]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-1 -left-1 h-5 w-5 rounded-bl-xl border-b-2 border-l-2 border-[#19a968]" />
                  <span aria-hidden="true" className="pointer-events-none absolute -bottom-1 -right-1 h-5 w-5 rounded-br-xl border-b-2 border-r-2 border-[#19a968]" />
                  <img
                    src="/assets/payments/qrmaya-code.png"
                    alt="ICICI UPI payment QR for Rohit Kant, UPI ID rohitka017@icici"
                    width="430"
                    height="430"
                    loading="lazy"
                    className="h-auto w-full rounded-[18px] bg-white object-contain"
                  />
                </a>

                <p className="mx-auto mt-4 flex w-fit max-w-full items-center gap-2 rounded-full bg-[#e9f8ef] px-3.5 py-2 text-xs text-[#146345]">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0 text-[#16a765]" aria-hidden="true">
                    <path d="M12 2 4 5v6c0 5 3.4 9.2 8 11 4.6-1.8 8-6 8-11V5l-8-3Zm-1.1 13.8-3.2-3.2 1.4-1.4 1.8 1.8 4-4 1.4 1.4-5.4 5.4Z" />
                  </svg>
                  <span>UPI ID: <strong className="font-bold">rohitka017@icici</strong></span>
                </p>

                <div className="mt-4 flex gap-2.5 rounded-2xl border border-[#c6e4ff] bg-[#edf7ff] p-3.5 text-xs leading-5 text-[#244b75]">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 h-4 w-4 shrink-0 text-[#138be0]" aria-hidden="true">
                    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z" />
                  </svg>
                  <p>
                    Confirm the amount with our team before paying. You can also use the bank transfer details.
                  </p>
                </div>

                <a
                  href="https://wa.me/919805607017?text=Hi%20Maya%20Tours%2C%20I%20need%20help%20with%20a%20payment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#076448] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#034b37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e3a72d]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <path d="M20 11.5a8.3 8.3 0 0 1-12.3 7.3L4 20l1.2-3.5A8.3 8.3 0 1 1 20 11.5Z" />
                    <path d="M9 8.5c.3-.5.6-.5.9-.5.2 0 .4 0 .6.5l.8 1.8c.1.3.1.5-.1.7l-.6.7c.8 1.4 1.5 2 2.9 2.7l.7-.7c.2-.2.5-.3.8-.1l1.6.8c.3.2.4.4.3.7-.2.8-.8 1.3-1.5 1.5-1.3.3-3.2-.4-5-2-1.8-1.6-2.7-3.4-2.5-4.7.1-.6.5-1.1 1.1-1.4Z" />
                  </svg>
                  Contact us on WhatsApp
                  <span aria-hidden="true">→</span>
                </a>
              </aside>
            </div>

            <div className="mt-7 grid gap-3 border-y border-[#dfe8df] bg-white/45 py-4 text-center sm:grid-cols-3 sm:divide-x sm:divide-[#cdd9d0] sm:gap-0">
              <div className="flex items-center justify-center gap-2.5 px-3 py-1 text-xs font-semibold text-[#244b3e]">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 text-[#08734f]" aria-hidden="true">
                  <path d="M12 2 3.5 5v6.2c0 5 3.6 9.3 8.5 10.8 4.9-1.5 8.5-5.8 8.5-10.8V5L12 2Zm-1 13.6-3.3-3.3 1.4-1.4 1.9 1.9 4.9-4.9 1.4 1.4-6.3 6.3Z" />
                </svg>
                Secure &amp; verified details
              </div>
              <div className="flex items-center justify-center gap-2.5 px-3 py-1 text-xs font-semibold text-[#244b3e]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-[#08734f]" aria-hidden="true">
                  <path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2Zm16 0h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2Zm-4 7a4 4 0 0 1-4 2h-1" />
                </svg>
                Need help? Contact our team
              </div>
              <div className="flex items-center justify-center gap-2.5 px-3 py-1 text-xs font-semibold text-[#244b3e]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-[#08734f]" aria-hidden="true">
                  <path d="m8 12 3 3a2 2 0 0 0 3-1l1-1M7 8l3-3a2 2 0 0 1 3 0l2 2M4 10l5 5a2 2 0 0 0 3 0l1-1M20 10l-5 5a2 2 0 0 1-3 0l-1-1M2 9l2-2 4 4-2 2-4-4Zm20 0-2-2-4 4 2 2 4-4Z" />
                </svg>
                Safe &amp; reliable payment
              </div>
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