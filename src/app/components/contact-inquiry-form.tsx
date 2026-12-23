"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { submitLead } from "../../lib/lead-submission";

const fieldClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-[#dfe4dc] bg-[#fbfcf9] px-4 py-3 text-sm text-[#173329] outline-none transition placeholder:text-[#9aa39c] focus:border-[#a98a43] focus:ring-2 focus:ring-[#C9A84C]/20";

export default function ContactInquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    setStatus("sending");
    setErrorMessage("");

    try {
      await submitLead("contact", {
        name: String(formData.get("name") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        topic: String(formData.get("topic") ?? "").trim(),
        message: String(formData.get("message") ?? "").trim(),
        website: String(formData.get("website") ?? "").trim(),
      });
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
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#e2e6df] bg-white p-5 shadow-[0_20px_60px_rgba(16,45,34,0.08)] sm:p-8"
    >
      <div className="mb-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a88639]">
          Contact Maya Tours
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#173329]">
          Send us your enquiry
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#68766e]">
          Let us know a little about what you need.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <input
          className="hidden"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <label htmlFor="contact-name" className="block text-sm font-semibold text-[#29443a]">
          Full name
          <input
            className={fieldClassName}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
          />
        </label>
        <label htmlFor="contact-email" className="block text-sm font-semibold text-[#29443a]">
          Email address <span className="font-normal text-[#89938c]">(optional)</span>
          <input
            className={fieldClassName}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
          />
        </label>
        <label htmlFor="contact-topic" className="block text-sm font-semibold text-[#29443a] sm:col-span-2">
          What can we help with?
          <select
            className={fieldClassName}
            id="contact-topic"
            name="topic"
            defaultValue=""
            required
          >
            <option value="" disabled>Select a topic</option>
            <option>Tour or holiday package</option>
            <option>Trek or outdoor experience</option>
            <option>Taxi booking</option>
            <option>Hotel booking</option>
            <option>Custom itinerary</option>
            <option>Other enquiry</option>
          </select>
        </label>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[#29443a] sm:col-span-2">
          Your message
          <textarea
            className={`${fieldClassName} min-h-36 resize-y`}
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Tell us about your destination, dates, group, or questions."
            required
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#173f32] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#245744] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending enquiry…" : "Send enquiry"}
      </button>
      {status === "success" ? (
        <p role="status" className="mt-3 text-center text-sm text-[#245744]">
          Thanks — your enquiry has been sent to Maya Tours.
        </p>
      ) : status === "error" ? (
        <p role="alert" className="mt-3 text-center text-sm text-red-700">
          {errorMessage}
        </p>
      ) : (
        <p className="mt-3 text-center text-xs leading-5 text-[#7b857e]">
          Your enquiry will be emailed to our team. We’ll use your contact details to reply.
        </p>
      )}
    </form>
  );
}
