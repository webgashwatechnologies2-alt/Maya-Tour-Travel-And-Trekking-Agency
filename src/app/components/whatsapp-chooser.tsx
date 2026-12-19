"use client";

import { useEffect, useRef, useState } from "react";

const PHONE_NUMBERS = [
  {
    display: "+91 98056 07017",
    digits: "919805607017",
    tel: "tel:+919805607017",
    label: "Primary Desk",
  },
  {
    display: "+91 86288 40599",
    digits: "918628840599",
    tel: "tel:+918628840599",
    label: "Alternate Desk",
  },
];

type ChooserState = {
  mode: "whatsapp" | "call";
  query: string;
};

export default function WhatsAppChooser() {
  const [state, setState] = useState<ChooserState | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      // Do not intercept links inside this chooser itself
      if (anchor.closest("[data-dual-number-chooser]")) return;

      const href = anchor.getAttribute("href") || "";

      if (href.includes("wa.me/919805607017")) {
        event.preventDefault();
        const qIndex = href.indexOf("?");
        const query = qIndex >= 0 ? href.slice(qIndex) : "";
        setState({ mode: "whatsapp", query });
        return;
      }

      if (anchor.hasAttribute("data-dual-call")) {
        event.preventDefault();
        setState({ mode: "call", query: "" });
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  useEffect(() => {
    if (!state) return;
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setState(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state]);

  if (!state) return null;

  const isWhatsApp = state.mode === "whatsapp";

  return (
    <div
      data-dual-number-chooser="true"
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#0d1f18]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dual-number-chooser-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) setState(null);
      }}
    >
      <div className="relative w-full max-w-sm rounded-3xl border border-[#dfe3d9] bg-[#f7f7f3] p-6 text-[#173329] shadow-2xl">
        <button
          ref={closeRef}
          type="button"
          onClick={() => setState(null)}
          aria-label="Close number selection"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#dfe3d9] bg-white text-base text-[#53645b] transition hover:bg-[#eef0e9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a84c]"
        >
          ×
        </button>

        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#a88639]">
          {isWhatsApp ? "WhatsApp Maya Tours" : "Call Maya Tours"}
        </p>
        <h2
          id="dual-number-chooser-title"
          className="mt-1.5 text-xl font-semibold tracking-tight text-[#173329]"
        >
          {isWhatsApp ? "Choose a WhatsApp number" : "Choose a number to call"}
        </h2>
        <p className="mt-1 text-xs leading-5 text-[#68766e]">
          {isWhatsApp
            ? "Select either number below to continue to WhatsApp with your message."
            : "Select either number below to call our Himachal travel desk."}
        </p>

        <div className="mt-4 space-y-2.5">
          {PHONE_NUMBERS.map((item) => {
            const href = isWhatsApp
              ? `https://wa.me/${item.digits}${state.query}`
              : item.tel;
            return (
              <a
                key={item.digits}
                href={href}
                target={isWhatsApp ? "_blank" : undefined}
                rel={isWhatsApp ? "noopener noreferrer" : undefined}
                onClick={() => setState(null)}
                className="flex items-center justify-between rounded-2xl border border-[#dfe3d9] bg-white px-4 py-3.5 transition hover:border-[#c9a84c] hover:bg-[#fbfaf5]"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a6a28]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#173329]">
                    {item.display}
                  </p>
                </div>
                <span
                  className={
                    isWhatsApp
                      ? "inline-flex items-center rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] font-bold text-white"
                      : "inline-flex items-center rounded-full bg-[#153f32] px-3 py-1.5 text-[11px] font-bold text-white"
                  }
                >
                  {isWhatsApp ? "WhatsApp ↗" : "Call ↗"}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
