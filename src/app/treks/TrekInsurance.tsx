
"use client";

import React from "react";

interface TrekInsuranceProps {
  distance: string;
  className?: string;
}
function getDistanceInKm(distance: string): number | null {
  if (!distance) return null;

  const normalized = distance.toLowerCase();

  if (
    normalized.includes("mile") ||
    normalized.includes("not specified") ||
    normalized.includes("price on request")
  ) {
    return null;
  }

  const matches = normalized.match(/\d+(?:\.\d+)?/g);

  if (!matches || matches.length === 0) {
    return null;
  }

  // If a distance range is supplied, use its upper limit.
  const values = matches.map(Number);

  return values.length > 1
    ? Math.max(...values)
    : values[0];
}

export default function TrekInsurance({
  distance,
  className = "",
}: TrekInsuranceProps) {
  const trekDistance = getDistanceInKm(distance);

  if (trekDistance === null) {
    return (
      <section
        className={`rounded-2xl border border-gray-200 bg-white p-5 shadow-sm ${className}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
            🛡️
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Trek Insurance
            </h3>
            <p className="text-sm text-gray-500">
              Insurance pricing will be confirmed during booking.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const insurancePrice = trekDistance <= 25 ? 300 : 500;

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50 p-5 shadow-sm ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <svg
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900">
              Trek Insurance
            </h3>
            <p className="text-xs text-gray-500">
              Extra protection for your journey
            </p>
          </div>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          Safety First
        </span>
      </div>

      {/* Price */}
      <div className="mt-5 rounded-xl border border-emerald-100 bg-white p-4">
        <p className="text-sm font-medium text-gray-500">
          Insurance Charges
        </p>

        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-emerald-700">
            ₹{insurancePrice.toLocaleString("en-IN")}
          </span>

          <span className="text-sm text-gray-500">
            / person
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-sm">
          <span className="text-gray-500">
            Trek Distance
          </span>

          <span className="font-semibold text-gray-800">
            {distance}
          </span>
        </div>
      </div>

      {/* Pricing information */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">
            Up to 25 KM
          </span>
          <span className="font-semibold text-gray-800">
            ₹300 / person
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">
            Above 25 KM
          </span>
          <span className="font-semibold text-gray-800">
            ₹500 / person
          </span>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-gray-500">
        Insurance charges are calculated according to the
        total trek distance. Coverage, policy terms and
        benefits are subject to the insurer's confirmation.
      </p>
    </section>
  );
}
