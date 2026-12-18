"use client";

import { useState } from "react";

const paymentDetails = [
  { label: "Account holder", value: "Rohit Kant", icon: "person" },
  { label: "Account number", value: "770101500484", icon: "number" },
  { label: "IFSC code", value: "ICIC0007701", icon: "bank" },
  { label: "UPI ID", value: "rohitka017@icici", icon: "upi" },
] as const;

function DetailIcon({ type }: { type: (typeof paymentDetails)[number]["icon"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {type === "person" && (
        <>
          <circle cx="12" cy="8" r="3" />
          <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
        </>
      )}
      {type === "number" && <path d="M9 4 7 20M17 4l-2 16M5 9h14M4 15h14" />}
      {type === "bank" && (
        <>
          <path d="M3 9h18M5 9v9m4-9v9m6-9v9m4-9v9M3 21h18M12 3 2 8h20L12 3Z" />
        </>
      )}
      {type === "upi" && <path d="m13 3-8 12h6l-1 6 9-13h-6l1-5Z" />}
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
    </svg>
  );
}

export default function PaymentDetails() {
  const [copiedValue, setCopiedValue] = useState("");
  const [copyError, setCopyError] = useState(false);

  async function copyValue(value: string) {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => setCopiedValue(""), 1800);
    } catch {
      setCopiedValue("");
      setCopyError(true);
    }
  }

  return (
    <section
      aria-labelledby="bank-transfer-heading"
      className="overflow-hidden rounded-[26px] border border-[#dfe9e1] bg-white shadow-[0_20px_55px_rgba(16,65,49,0.12)]"
    >
      <div className="relative isolate flex min-h-[100px] items-center gap-4 overflow-hidden bg-[#07513f] px-5 py-5 text-white sm:px-7">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-90"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(4, 67, 53, .98) 0%, rgba(4, 67, 53, .88) 54%, rgba(4, 67, 53, .32) 100%), url('/assets/cloned/images/triund-trek-backpacking.webp')",
            backgroundPosition: "center 47%",
            backgroundSize: "cover",
          }}
        />
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff7df] text-[#07513f]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path d="M3 10h18M5 10V20M9 10V20M15 10V20M19 10V20M3 20h18M12 3 2 8h20L12 3Z" />
          </svg>
        </span>
        <div className="relative min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f4d57c]">
            Bank transfer
          </p>
          <h2 id="bank-transfer-heading" className="mt-1 text-xl font-semibold sm:text-2xl">
            Account details
          </h2>
        </div>
      </div>

      <div className="p-5 sm:px-7 sm:py-6">
        <div className="divide-y divide-[#e7eee8]">
          {paymentDetails.map(({ label, value, icon }) => (
            <div key={label} className="flex items-center gap-3 py-3.5 first:pt-0 sm:gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e6f5ec] text-[#08734f]">
                <DetailIcon type={icon} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-[#68766f]">{label}</p>
                <p className="mt-0.5 break-all text-sm font-bold tracking-[0.01em] text-[#132c28] sm:text-base">
                  {value}
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyValue(value)}
                className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#a5dabb] px-3 text-xs font-semibold text-[#075b43] transition-colors hover:bg-[#eff9f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08734f]"
                aria-label={`Copy ${label.toLowerCase()}`}
              >
                <CopyIcon />
                {copiedValue === value ? "Copied" : "Copy"}
              </button>
            </div>
          ))}
        </div>

        <p
          className="mt-3 flex items-center gap-2 rounded-2xl bg-[#e7f6ec] px-3.5 py-3 text-xs font-medium leading-5 text-[#164b39]"
          aria-live="polite"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#19a968] text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="m5 12 4 4L19 6" />
            </svg>
          </span>
          {copyError
            ? "Could not copy automatically. Please select and copy the details manually."
            : copiedValue
              ? "Copied to clipboard."
              : "Double-check the account details before confirming your transfer."}
        </p>

        <div className="mt-3 flex gap-3 rounded-2xl border-l-[3px] border-[#efa52b] bg-[#fff6df] p-4 text-[#192b2a]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mt-0.5 h-7 w-7 shrink-0 text-[#d98a12]"
            aria-hidden="true"
          >
            <path d="M9 18h6m-5 3h4m-2-20a7 7 0 0 0-4 12.75c.6.4 1 1.05 1 1.75h6c0-.7.4-1.35 1-1.75A7 7 0 0 0 12 1Z" />
          </svg>
          <div className="min-w-0">
            <p className="text-sm font-bold">After you pay</p>
            <p className="mt-1 text-xs leading-5 text-[#43534c]">
              Keep your UTR or transaction reference and share it with our team so we can match it to your booking.
            </p>
            <a
              href="https://wa.me/919805607017?text=Hi%20Maya%20Tours%2C%20I%20have%20completed%20a%20payment.%20Please%20help%20me%20confirm%20it."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-8 items-center gap-2 text-xs font-bold text-[#dd7100] transition-colors hover:text-[#a95100] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a95100]"
            >
              Share payment reference
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="h-2 bg-[#08704f]" />
    </section>
  );
}
