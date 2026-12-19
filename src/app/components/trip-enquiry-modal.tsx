"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { useState } from "react";
import { submitLead } from "../../lib/lead-submission";

type TripEnquiryModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const fieldClassName =
  "mt-1.5 min-h-11 w-full rounded-xl border border-[#dfe4dc] bg-[#f8faf8] px-3.5 py-2.5 text-sm text-[#173329] outline-none transition placeholder:text-[#9aa39c] focus:border-[#a98a43] focus:ring-2 focus:ring-[#c9a84c]/20";

const planningBenefits = [
  "Local Himachal knowledge",
  "Trips shaped around your plans",
  "Direct support from our team",
  "Clear details before you confirm",
];

export default function TripEnquiryModal({ isOpen, onClose }: TripEnquiryModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    setStatus("idle");
    setErrorMessage("");
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusableElements = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const fields: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      if (typeof value === "string") fields[key] = value.trim();
    }

    setStatus("sending");
    setErrorMessage("");
    try {
      await submitLead("trip-planner", fields);
      formElement.reset();
      setStatus("success");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Your enquiry could not be sent. Please try again."
      );
      setStatus("error");
    }
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#081a16]/75 p-2 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="trip-enquiry-title"
        aria-describedby="trip-enquiry-description"
        className="relative grid max-h-[96dvh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:rounded-3xl lg:max-h-[92vh] lg:grid-cols-[0.88fr_1.12fr]"
      >
        <aside className="hidden flex-col bg-[#f4f4ee] p-6 sm:p-8 lg:flex">
          <div className="relative h-48 overflow-hidden rounded-2xl sm:h-56">
            <img
              src="/assets/cloned/images/treakkingslider.jpg"
              alt="A scenic Himalayan landscape"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10261f]/85 via-[#10261f]/15 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-[#173f32]/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              Himachal, made personal
            </span>
            <p className="absolute bottom-4 left-4 right-4 text-xl font-semibold leading-tight text-white">
              Find your own way into the mountains.
            </p>
          </div>

          <div className="mt-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
              Maya Tours · Shimla
            </p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight text-[#173329]">
              A local team for your next Himalayan journey.
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#68766e]">
              Tell us what matters to you and we’ll help you explore the right options.
            </p>
          </div>

          <div className="mt-1 mb-1 grid grid-cols-2 gap-2.5">
            {planningBenefits.map((benefit) => (
              <div
                key={benefit}
                className="flex min-h-[70px] items-center gap-2.5 rounded-xl border border-[#e2e6df] bg-white px-3 py-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f4f1e6] text-[#9d7d32]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>
                <span className="text-xs font-semibold leading-4 text-[#29443a]">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-2xl border border-[#e2e6df] bg-white p-4">
            <p className="text-sm font-semibold text-[#173329]">Prefer to talk directly?</p>
            <div className="mt-3 grid grid-cols-1 gap-2">
              <a
                href="https://wa.me/919805607017?text=Hi%20Maya%20Tours%2C%20I%20would%20like%20to%20plan%20a%20Himachal%20trip."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#173f32] px-3 text-xs font-bold text-white transition hover:bg-[#245744]"
              >
                WhatsApp us
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+919805607017"
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#dfe4dc] px-2.5 text-[11px] font-bold text-[#29443a] transition hover:bg-[#f4f4ee]"
                >
                  +91 98056 07017
                </a>
                <a
                  href="tel:+918628840599"
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-[#dfe4dc] px-2.5 text-[11px] font-bold text-[#29443a] transition hover:bg-[#f4f4ee]"
                >
                  +91 86288 40599
                </a>
              </div>
            </div>
          </div>
        </aside>

        <section className="relative p-5 pt-14 sm:p-8 sm:pt-16 lg:p-10 lg:pt-10">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close trip enquiry form"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#e1e6e0] bg-white text-lg text-[#53645b] shadow-sm transition hover:bg-[#f4f4ee] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
          >
            ×
          </button>

          <div className="mb-5">
            <span className="inline-flex rounded-full border border-[#e5d7b4] bg-[#faf6e9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8a6a28]">
              Plan your Himalayan trip
            </span>
            <h2
              id="trip-enquiry-title"
              className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-[#173329] sm:text-3xl"
            >
              Let’s shape your next journey.
            </h2>
            <p id="trip-enquiry-description" className="mt-2 max-w-xl text-sm leading-6 text-[#68766e]">
              Share a few details. We’ll use them to start a helpful, no-pressure conversation about your trip.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              className="hidden"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
              <label htmlFor="trip-name" className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#526258] sm:col-span-2">
                Full name <span className="text-[#bd8732]">*</span>
                <input
                  className={fieldClassName}
                  id="trip-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </label>

              <label htmlFor="trip-phone" className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#526258]">
                WhatsApp / phone <span className="text-[#bd8732]">*</span>
                <input
                  className={fieldClassName}
                  id="trip-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 98765 43210"
                  pattern="[0-9+() -]{8,20}"
                  title="Enter a valid phone number."
                  required
                />
              </label>

              <label htmlFor="trip-email" className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#526258]">
                Email address
                <input
                  className={fieldClassName}
                  id="trip-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                />
              </label>

              <label htmlFor="trip-destination" className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#526258]">
                Destination / query <span className="text-[#bd8732]">*</span>
                <input
                  className={fieldClassName}
                  id="trip-destination"
                  name="destination"
                  type="text"
                  placeholder="e.g. Shimla, Spiti Valley..."
                  required
                />
              </label>

              <label htmlFor="trip-date" className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#526258]">
                Approx. travel date
                <input
                  className={fieldClassName}
                  id="trip-date"
                  name="travel-date"
                  type="date"
                />
              </label>

              <label htmlFor="trip-travellers" className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#526258]">
                Total travellers <span className="text-[#bd8732]">*</span>
                <select
                  className={fieldClassName}
                  id="trip-travellers"
                  name="travellers"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>Select group size</option>
                  <option>1 traveller</option>
                  <option>2 travellers</option>
                  <option>3–4 travellers</option>
                  <option>5–8 travellers</option>
                  <option>9 or more travellers</option>
                </select>
              </label>

              <label htmlFor="trip-type" className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#526258]">
                What are you planning? <span className="text-[#bd8732]">*</span>
                <select
                  className={fieldClassName}
                  id="trip-type"
                  name="trip-type"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>Select trip type</option>
                  <option>Holiday / sightseeing</option>
                  <option>Trek / outdoor adventure</option>
                  <option>Taxi / transfers</option>
                  <option>Hotel / stay</option>
                  <option>Custom itinerary</option>
                  <option>Still exploring</option>
                </select>
              </label>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#173f32] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(21,63,50,0.18)] transition hover:bg-[#245744] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? "Sending request…" : "Request a trip plan"}
            </button>
            {status === "success" ? (
              <p role="status" className="mt-3 text-center text-sm text-[#245744]">
                Thanks — your trip-planning request has been sent.
              </p>
            ) : status === "error" ? (
              <p role="alert" className="mt-3 text-center text-sm text-red-700">
                {errorMessage}
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] font-medium text-[#718078]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d9a69]" />
                  No payment through this form
                </span>
                <span aria-hidden="true">·</span>
                <span>Your request is emailed securely to our team</span>
              </div>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}
