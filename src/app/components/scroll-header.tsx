"use client";

import { useEffect } from "react";

export default function ScrollHeader() {
  useEffect(() => {
    const updateHeader = () => {
      document.body.classList.toggle("header-scrolled", window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateHeader);
      document.body.classList.remove("header-scrolled");
    };
  }, []);

  return null;
}
