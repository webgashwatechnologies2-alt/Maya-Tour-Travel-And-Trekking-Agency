export type LeadFormType =
  | "contact"
  | "taxi-booking"
  | "hotel-booking"
  | "trip-planner"
  | "trek-enquiry"
  | "churdhar-trek";

const LEAD_ENDPOINT =
  process.env.NODE_ENV === "development"
    ? "http://127.0.0.1:3002/api/lead.php"
    : "/api/lead.php";

export async function submitLead(
  formType: LeadFormType,
  fields: Record<string, string>
): Promise<void> {
  const response = await fetch(LEAD_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ formType, fields }),
  });
  let result: { success?: unknown; error?: unknown };
  try {
    result = (await response.json()) as {
      success?: unknown;
      error?: unknown;
    };
  } catch {
    throw new Error("The email service is unavailable. Please try again later.");
  }

  if (!response.ok || result.success !== true) {
    throw new Error(
      typeof result.error === "string"
        ? result.error
        : "Your enquiry could not be sent. Please try again or contact us."
    );
  }
}
