import SiteHeader from "./site-header";
import BookingInquiryForm from "./booking-inquiry-form";
import ExploreSection from "../sections/explore-section";

type ServiceCard = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

type ServiceLandingPageProps = {
  bookingType: "taxi" | "hotel";
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  features: { title: string; description: string }[];
  optionsTitle: string;
  options: ServiceCard[];
  detailLabel: string;
};

const steps = [
  {
    number: "01",
    title: "Share your plans",
    description: "Tell us your dates, group size, and the places you have in mind.",
  },
  {
    number: "02",
    title: "Get tailored options",
    description: "Our team will help you compare suitable choices for your trip.",
  },
  {
    number: "03",
    title: "Confirm the details",
    description: "Review availability and pricing with us before you confirm.",
  },
];

export default function ServiceLandingPage({
  bookingType,
  name,
  eyebrow,
  title,
  description,
  heroImage,
  heroImageAlt,
  features,
  optionsTitle,
  options,
  detailLabel,
}: ServiceLandingPageProps) {
  const whatsappMessage = bookingType === "taxi"
    ? "Hi Maya Tours, I would like to enquire about taxi booking in Himachal."
    : "Hi Maya Tours, I would like to enquire about hotel booking in Himachal.";
  const bookingGuidance = bookingType === "taxi"
    ? ["Pickup and drop-off points", "Travel date and preferred time", "Passenger count and luggage"]
    : ["Destination and stay dates", "Number of guests and rooms", "Preferred stay style or budget"];
  const whatsappUrl = `https://wa.me/919805607017?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="bg-[#f7f7f3] text-[#173329]">
        <section className="relative isolate flex min-h-[660px] items-center overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:min-h-[710px] lg:px-12 lg:pb-24">
          <img
            src={heroImage}
            alt={heroImageAlt}
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b211d]/90 via-[#102b24]/75 to-[#102b24]/25" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0b211d]/45 via-transparent to-[#0b211d]/20" />

          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="mb-8 text-xs font-medium text-white/70">
                <a href="/" className="transition hover:text-white">Home</a>
                <span className="mx-2 text-[#dfbd70]">/</span>
                <span>Travel services</span>
                <span className="mx-2 text-[#dfbd70]">/</span>
                <span className="text-white">{name}</span>
              </nav>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#e7c576]">
                {eyebrow}
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-4xl">
                {title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                {description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#booking"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d2b15f] px-7 py-3 text-sm font-bold text-[#132c24] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#e2c779]"
                >
                  Start your booking request
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#options"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  Explore your options
                </a>
              </div>
              <p className="mt-4 text-xs leading-5 text-white/65">
                No online payment required to enquire. Details are confirmed with our team.
              </p>
            </div>

            <aside className="hidden rounded-3xl border border-white/20 bg-[#112a23]/65 p-7 text-white shadow-2xl backdrop-blur-md sm:block lg:ml-auto lg:max-w-sm lg:p-8">
              <span className="inline-flex rounded-full border border-[#e1c578]/35 bg-[#e1c578]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e7c576]">
                Personalised planning
              </span>
              <h2 className="mt-5 text-2xl font-semibold leading-snug">
                A better trip starts with the right details.
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Share a few essentials and we’ll help you plan the next step.
              </p>
              <div className="mt-7 space-y-4 border-t border-white/15 pt-5">
                {[detailLabel, "Travel dates", "Number of guests"].map((item, index) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-[#e7c576]">
                      0{index + 1}
                    </span>
                    <span className="text-sm text-white/85">{item}</span>
                  </div>
                ))}
              </div>
              <a
                href="#booking"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#e7c576] transition hover:text-white"
              >
                Share your details <span aria-hidden="true">→</span>
              </a>
            </aside>
          </div>
        </section>

        <section aria-label={`${name} highlights`} className="relative z-10 mx-auto -mt-8 grid max-w-7xl gap-3 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
          {features.map((feature, index) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-[#e9e9df] bg-white p-5 shadow-[0_12px_35px_rgba(16,45,34,0.07)] sm:p-6"
            >
              <span className="text-[11px] font-bold tracking-[0.16em] text-[#ad8b3e]">
                0{index + 1}
              </span>
              <h2 className="mt-2 text-base font-semibold text-[#173329]">{feature.title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-[#68766e]">{feature.description}</p>
            </article>
          ))}
        </section>

        <section id="options" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-20 pb-0 lg:px-12 pb-0">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
                Made for your itinerary
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173329] sm:text-4xl">
                {optionsTitle}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#68766e]">
              Tell us what matters to you. We’ll help narrow down the choices for your dates and group.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {options.map((option) => (
              <article
                key={option.title}
                className="group overflow-hidden rounded-3xl border border-[#e8e8df] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(16,45,34,0.12)]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={option.image}
                    alt={option.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10261f]/45 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#173329]">{option.title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-[#68766e]">{option.description}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#846b30] transition group-hover:gap-3"
                  >
                    Ask about this <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="booking" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-10 lg:px-12">
          <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="pt-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
                Start planning
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173329] sm:text-4xl">
                A few details make it personal.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[#68766e]">
                Fill in what you know so far. We’ll use your preferences to help with the next steps and confirm availability and pricing with you.
              </p>
              <div className="mt-8 rounded-2xl border border-[#e3e6dc] bg-[#eef0e9] p-5">
                <p className="text-sm font-semibold text-[#173329]">What happens next?</p>
                <p className="mt-2 text-sm leading-6 text-[#68766e]">
                  Your details are emailed to our team so we can follow up. Nothing is booked until you confirm directly with us.
                </p>
              </div>
              <div className="mt-5 rounded-2xl bg-[#153f32] p-5 text-white shadow-[0_14px_35px_rgba(16,45,34,0.12)] sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e2c477]">
                  Helpful checklist
                </p>
                <h3 className="mt-2 text-lg font-semibold">A little detail goes a long way.</h3>
                <ul className="mt-4 space-y-3">
                  {bookingGuidance.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-5 text-white/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-[#e2c477]">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#846b30]">
                <a
                  href="tel:+919805607017"
                  className="inline-flex items-center gap-2 transition hover:text-[#173329]"
                >
                  Prefer to call? +91 98056 07017 <span aria-hidden="true">→</span>
                </a>
                <a
                  href="tel:+918628840599"
                  className="inline-flex items-center gap-2 transition hover:text-[#173329]"
                >
                  +91 86288 40599 <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
            <BookingInquiryForm service={bookingType} />
          </div>
        </section>

        <section className="bg-[#eef0e9] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
                Simple, personal, clear
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173329] sm:text-4xl">
                How planning works
              </h2>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {steps.map((step) => (
                <article key={step.number} className="rounded-2xl border border-[#dfe3d9] bg-white/70 p-6 sm:p-7">
                  <span className="text-sm font-bold text-[#ae8c3d]">{step.number}</span>
                  <h3 className="mt-4 text-lg font-semibold text-[#173329]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#68766e]">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 rounded-[2rem] bg-[#153f32] px-7 py-10 text-white sm:px-10 lg:flex-row lg:items-center lg:px-14 lg:py-12">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e2c477]">
                Let’s make it yours
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to plan your Himachal trip?
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/70">
                Send your dates and preferences. Our team will help you with the next steps.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d2b15f] px-6 py-3 text-sm font-bold text-[#132c24] transition hover:bg-[#e2c779]"
              >
                Enquire on WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                href="tel:+919805607017"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Call +91 98056 07017
              </a>
              <a
                href="tel:+918628840599"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Call +91 86288 40599
              </a>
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
