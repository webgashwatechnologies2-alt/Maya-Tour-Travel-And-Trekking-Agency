"use client";

import { useCallback, useEffect, useState } from "react";
import TripEnquiryModal from "./trip-enquiry-modal";

const popupSeenKey = "maya-trip-enquiry-shown";

export default function TripEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const closePopup = useCallback(() => setIsOpen(false), []);

  console.log("[TripEnquiryPopup] Component mounted");

  useEffect(() => {
    const openPopup = () => {
      console.log("[TripEnquiryPopup] Opening popup");
      try {
        window.sessionStorage.setItem(popupSeenKey, "true");
      } catch (e) {
        console.error("[TripEnquiryPopup] sessionStorage error:", e);
      }
      setIsOpen(true);
    };

    // Listen for manual trigger events
    window.addEventListener("maya:open-trip-enquiry", openPopup);
    console.log("[TripEnquiryPopup] Event listener added");

    // Auto-show popup after 2 seconds on any page (if not shown before)
    const timer = window.setTimeout(() => {
      try {
        const seen = window.sessionStorage.getItem(popupSeenKey);
        console.log("[TripEnquiryPopup] Timer fired, seen:", seen);
        if (seen !== "true") {
          openPopup();
        }
      } catch (e) {
        console.error("[TripEnquiryPopup] sessionStorage check error:", e);
        // If sessionStorage fails, show popup anyway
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
