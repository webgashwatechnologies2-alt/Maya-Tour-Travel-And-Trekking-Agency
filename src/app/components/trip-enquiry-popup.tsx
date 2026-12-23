"use client";

import { useCallback, useEffect, useState } from "react";
import TripEnquiryModal from "./trip-enquiry-modal";

const popupSeenKey = "maya-trip-enquiry-shown-v2";

export default function TripEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const closePopup = useCallback(() => setIsOpen(false), []);

  console.log("[TripEnquiryPopup] Component mounted");

  useEffect(() => {
    // Clear legacy flags set by older versions of this popup
    try {
      window.sessionStorage.removeItem("maya-trip-enquiry-shown");
      window.localStorage.removeItem("maya-trip-enquiry-shown");
    } catch (e) {
      // ignore storage cleanup errors
    }

    const openPopup = () => {
      console.log("[TripEnquiryPopup] Opening popup");
      try {
        window.localStorage.setItem(popupSeenKey, "true");
      } catch (e) {
        console.error("[TripEnquiryPopup] localStorage error:", e);
      }
      setIsOpen(true);
    };

    // Listen for manual trigger events
    window.addEventListener("maya:open-trip-enquiry", openPopup);
    console.log("[TripEnquiryPopup] Event listener added");

    // Auto-show popup after 2 seconds only on the visitor's first visit
    const timer = window.setTimeout(() => {
      try {
        const seen = window.localStorage.getItem(popupSeenKey);
        console.log("[TripEnquiryPopup] Timer fired, seen:", seen);
        if (seen !== "true") {
          openPopup();
        }
      } catch (e) {
        console.error("[TripEnquiryPopup] localStorage check error:", e);
        // If storage is unavailable, show popup anyway
        openPopup();
      }
    }, 2000);

    return () => {
      window.removeEventListener("maya:open-trip-enquiry", openPopup);
      window.clearTimeout(timer);
      console.log("[TripEnquiryPopup] Cleanup");
    };
  }, []);

  return <TripEnquiryModal isOpen={isOpen} onClose={closePopup} />;
}
