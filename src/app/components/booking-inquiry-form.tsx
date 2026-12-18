"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { submitLead } from "../../lib/lead-submission";

type BookingInquiryFormProps = {
  service: "taxi" | "hotel";
};

const fieldClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-[#dfe4dc] bg-[#fbfcf9] px-4 py-3 text-sm text-[#173329] outline-none transition placeholder:text-[#9aa39c] focus:border-[#a98a43] focus:ring-2 focus:ring-[#c9a84c]/20";

function getNextDate(dateValue: string) {
  const [year, month, day] = dateValue.split("-").map(Number);
  const nextDate = new Date(year, month - 1, day + 1);
  const nextMonth = String(nextDate.getMonth() + 1).padStart(2, "0");
  const nextDay = String(nextDate.getDate()).padStart(2, "0");

  return `${nextDate.getFullYear()}-${nextMonth}-${nextDay}`;
}

function FormField({
  id,
  label,
  type = "text",
  required = false,
  autoComplete,
  min,
  onChange,
  pattern,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  min?: number | string;
  onChange?: (value: string) => void;
  pattern?: string;
}) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-[#29443a]">
      {label}
      <input
        className={fieldClassName}
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        min={min}
        onChange={onChange ? (event) => onChange(event.target.value) : undefined}
        pattern={pattern}
      />
    </label>
  );
}

function GuestSelect({ hotel }: { hotel: boolean }) {
  return (
    <label htmlFor="guests" className="block text-sm font-semibold text-[#29443a]">
      Guests
      <select className={fieldClassName} id="guests" name="guests" defaultValue="" required>
        <option value="" disabled>Select guests</option>
        <option>1 guest</option>
        <option>2 guests</option>
        <option>3–4 guests</option>
        <option>5 or more guests</option>
      </select>
      {hotel && (
        <span className="mt-1 block text-xs font-normal text-[#79847c]">
          Include children in the total.
        </span>
      )}
    </label>
  );
}

export default function BookingInquiryForm({ service }: BookingInquiryFormProps) {
  const isTaxi = service === "taxi";
  const [checkInDate, setCheckInDate] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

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
      await submitLead(isTaxi ? "taxi-booking" : "hotel-booking", fields);
      formElement.reset();
      setCheckInDate("");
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
      className="rounded-3xl border border-[#e6e9e2] bg-white p-5 shadow-[0_20px_60px_rgba(16,45,34,0.08)] sm:p-8"
    >
      <input
        className="hidden"
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="mb-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a88639]">
          {isTaxi ? "Taxi enquiry" : "Stay enquiry"}
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#173329]">
          {isTaxi ? "Tell us about your ride" : "Tell us about your stay"}
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#68766e]">
          Share your details and our team will follow up by email or phone.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Full name" required autoComplete="name" />
        <FormField
          id="phone"
          label="Your WhatsApp number"
          type="tel"
          required
          autoComplete="tel"
          pattern="[0-9+() -]{8,20}"
        />
        {isTaxi ? (
          <>
            <FormField id="pickup" label="Pickup location" required />
            <FormField id="destination" label="Destination / route" required />
            <FormField id="travel-date" label="Travel date" type="date" required />
            <GuestSelect hotel={false} />
          </>
        ) : (
          <>
            <FormField id="destination" label="Destination" required />
            <FormField
              id="check-in"
              label="Check-in date"
              type="date"
              required
              onChange={setCheckInDate}
            />
            <FormField
              id="check-out"
              label="Check-out date"
              type="date"
              required
              min={checkInDate ? getNextDate(checkInDate) : undefined}
            />
            <GuestSelect hotel />
            <FormField id="rooms" label="Number of rooms" type="number" min={1} required />
          </>
        )}
        <label
          htmlFor="notes"
          className="block text-sm font-semibold text-[#29443a] sm:col-span-2"
        >
          {isTaxi ? "Additional preferences" : "Stay preferences or budget"}
          <textarea
            className={`${fieldClassName} min-h-28 resize-y`}
            id="notes"
            name="additional-notes"
            rows={4}
            placeholder={
              isTaxi
                ? "Anything else we should know about your journey?"
                : "Preferred stay style, amenities, or approximate budget"
            }
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#173f32] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#245744] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending enquiry…" : "Send enquiry"}
      </button>
      {status === "success" ? (
        <p role="status" className="mt-3 text-center text-sm text-[#245744]">
          Thanks — your {isTaxi ? "taxi" : "stay"} enquiry has been sent.
        </p>
      ) : status === "error" ? (
        <p role="alert" className="mt-3 text-center text-sm text-red-700">
          {errorMessage}
        </p>
      ) : (
        <p className="mt-3 text-center text-xs leading-5 text-[#7b857e]">
          Your enquiry will be emailed to our team. Nothing is booked until we confirm with you.
        </p>
      )}
    </form>
  );
}
