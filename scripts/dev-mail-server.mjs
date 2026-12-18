import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { randomUUID } from "node:crypto";
import nodemailer from "nodemailer";

function uniqid(prefix = "") {
  return prefix + randomUUID().replace(/-/g, "");
}

const PORT = Number(process.env.DEV_MAIL_PORT || 3002);
const ROOT_DIR = process.cwd();
const CONFIG_PATH = path.join(ROOT_DIR, "lead-mail-config.php");
const RECIPIENT_EMAIL = "info@mayatourtravelandtrekkingagency.com, no-replay@mayatourtravelandtrekkingagency.com";

const FORM_TYPES = {
  contact: { label: "Contact enquiry", required: ["name", "topic", "message"] },
  "taxi-booking": {
    label: "Taxi booking enquiry",
    required: ["name", "phone", "pickup", "destination", "travel-date", "guests"],
  },
  "hotel-booking": {
    label: "Hotel booking enquiry",
    required: ["name", "phone", "destination", "check-in", "check-out", "guests", "rooms"],
  },
  "trip-planner": {
    label: "Trip planning enquiry",
    required: ["name", "phone", "destination", "travellers", "trip-type"],
  },
  "trek-enquiry": { label: "Trek or tour enquiry", required: ["name", "phone", "trek"] },
  "churdhar-trek": { label: "Churdhar Trek enquiry", required: ["name", "phone", "trek"] },
};

const FIELD_LIMITS = {
  message: 4000,
  "additional-notes": 2000,
  notes: 2000,
  email: 254,
  name: 120,
  phone: 32,
};

const ALLOWED_FIELDS = new Set([
  "name",
  "email",
  "phone",
  "topic",
  "message",
  "destination",
  "pickup",
  "travel-date",
  "check-in",
  "check-out",
  "guests",
  "rooms",
  "travellers",
  "trip-type",
  "trek",
  "date",
  "people",
  "city",
  "additional-notes",
  "notes",
  "website",
]);

const LABELS = {
  name: "Name",
  email: "Email",
  phone: "Phone / WhatsApp",
  topic: "Topic",
  message: "Message",
  destination: "Destination",
  pickup: "Pickup location",
  "travel-date": "Travel date",
  "check-in": "Check-in",
  "check-out": "Check-out",
  guests: "Guests",
  rooms: "Rooms",
  travellers: "Travellers",
  "trip-type": "Trip type",
  trek: "Trek / tour",
  date: "Preferred date",
  people: "Travellers",
  city: "Starting city",
  "additional-notes": "Additional notes",
  notes: "Additional notes",
};

function readMailConfig() {
  if (!fs.existsSync(CONFIG_PATH)) {
    return null;
  }
  const raw = fs.readFileSync(CONFIG_PATH, "utf8");
  const config = {};
  const pairRegex = /'([a-z_]+)'\s*=>\s*'((?:\\'|[^'])*)'/g;
  for (const match of raw.matchAll(pairRegex)) {
    config[match[1]] = match[2].replace(/\\'/g, "'");
  }
  return config;
}

function sendJson(res, status, payload, origin = "*") {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin || "*";

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  if (req.url !== "/api/lead.php") {
    sendJson(res, 404, { success: false, error: "Not found." }, origin);
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { success: false, error: "Use POST to submit an enquiry." }, origin);
    return;
  }

  let rawBody = "";
  for await (const chunk of req) {
    rawBody += chunk;
    if (rawBody.length > 20000) {
      sendJson(res, 413, { success: false, error: "The enquiry is too long." }, origin);
      return;
    }
  }

  let parsed;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    sendJson(res, 400, { success: false, error: "The enquiry data is invalid." }, origin);
    return;
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    typeof parsed.formType !== "string" ||
    !parsed.fields ||
    typeof parsed.fields !== "object" ||
    Array.isArray(parsed.fields)
  ) {
    sendJson(res, 400, { success: false, error: "The enquiry data is invalid." }, origin);
    return;
  }

  const formConfig = FORM_TYPES[parsed.formType];
  if (!formConfig) {
    sendJson(res, 400, { success: false, error: "This enquiry form is not recognized." }, origin);
    return;
  }

  const fields = {};
  for (const [key, value] of Object.entries(parsed.fields)) {
    if (!ALLOWED_FIELDS.has(key) || typeof value !== "string") {
      sendJson(res, 400, { success: false, error: "One or more enquiry fields are invalid." }, origin);
      return;
    }
    const trimmed = value.trim().replace(/\r\n|\r/g, "\n");
    const limit = FIELD_LIMITS[key] ?? 250;
    if (trimmed.length > limit) {
      sendJson(res, 400, { success: false, error: "One or more enquiry fields are too long." }, origin);
      return;
    }
    fields[key] = trimmed;
  }

  if (fields.website) {
    sendJson(res, 400, { success: false, error: "This enquiry could not be accepted." }, origin);
    return;
  }

  for (const requiredKey of formConfig.required) {
    if (!fields[requiredKey]) {
      sendJson(res, 422, { success: false, error: "Please complete all required fields." }, origin);
      return;
    }
  }

  if (fields.phone && !/^[0-9+() -]{8,20}$/.test(fields.phone)) {
    sendJson(res, 422, { success: false, error: "Enter a valid phone number." }, origin);
    return;
  }

  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    sendJson(res, 422, { success: false, error: "Enter a valid email address." }, origin);
    return;
  }

  const config = readMailConfig();
  if (
    !config ||
    !config.smtp_host ||
    !config.smtp_port ||
    !config.smtp_username ||
    !config.smtp_password ||
    config.smtp_password === "PASTE_HOSTINGER_MAIL_PASSWORD_HERE"
  ) {
    sendJson(
      res,
      503,
      {
        success: false,
        error: "Email password is not set yet. Update smtp_password in lead-mail-config.php.",
      },
      origin
    );
    return;
  }

  const receivedAt = new Date().toISOString();
  const escapeHtml = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const messageLines = [
    "New website lead",
    `Form: ${formConfig.label}`,
    `Received: ${receivedAt}`,
    "",
  ];
  let htmlRows = "";
  for (const [key, value] of Object.entries(fields)) {
    if (key === "website" || !value) continue;
    const label = LABELS[key] || key.replace(/-/g, " ");
    messageLines.push(`${label}:`, value, "");
    htmlRows += `<tr><td style="padding:8px 12px;border-bottom:1px solid #e6e9e2;font-weight:600;color:#173329;width:160px;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e6e9e2;color:#2c3a32;white-space:pre-line;">${escapeHtml(value)}</td></tr>`;
  }

  const htmlBody = `<!DOCTYPE html><html><body style="margin:0;padding:20px;background:#f4f5f2;font-family:Arial,Helvetica,sans-serif;color:#173329;"><div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e6df;border-radius:10px;overflow:hidden;"><div style="background:#173329;color:#ffffff;padding:16px 20px;"><h2 style="margin:0;font-size:18px;">New Website Lead: ${escapeHtml(formConfig.label)}</h2><p style="margin:4px 0 0;font-size:12px;color:#d6dfd9;">Received: ${escapeHtml(receivedAt)}</p></div><table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table></div></body></html>`;

  try {
    const transporter = nodemailer.createTransport({
      host: config.smtp_host,
      port: Number(config.smtp_port),
      secure: config.smtp_encryption === "ssl",
      auth: {
        user: config.smtp_username,
        pass: config.smtp_password,
      },
    });

    await transporter.sendMail({
      from: `"Maya Tours" <${config.smtp_username}>`,
      to: RECIPIENT_EMAIL,
      replyTo: fields.email
        ? `"${(fields.name || "").replace(/[\r\n"]/g, " ")}" <${fields.email}>`
        : undefined,
      subject: `Maya Tours: New ${formConfig.label} - ${(fields.name || "Website Visitor").replace(/[\r\n]/g, " ")}`,
      text: messageLines.join("\n"),
      html: htmlBody,
      headers: {
        'message-id': `<${uniqid()}@mayatourtravelandtrekkingagency.com>`,
        'list-unsubscribe': '<https://mayatourtravelandtrekkingagency.com/contact>, <mailto:unsubscribe@mayatourtravelandtrekkingagency.com>',
        'list-unsubscribe-post': 'List-Unsubscribe=One-Click',
        'x-priority': '3',
        'x-msmail-priority': 'Normal',
        'precedence': 'bulk',
      },
    });

    sendJson(res, 200, { success: true, message: "Your enquiry has been sent." }, origin);
  } catch (error) {
    console.error("[dev-mail-server] SMTP send failed:", error);
    sendJson(
      res,
      502,
      {
        success: false,
        error: "Your enquiry could not be sent. Please check your SMTP credentials or try again.",
      },
      origin
    );
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[dev-mail-server] Listening on http://127.0.0.1:${PORT}/api/lead.php`);
});
