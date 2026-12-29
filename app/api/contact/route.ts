import { openingSpecials } from "../../content";

/**
 * Website forms, sent by email through Resend:
 *   - the questions form (ContactForm), and
 *   - the grand opening specials form (OpeningSpecials, kind: "special").
 *
 * Secrets and settings (never in the code):
 *   RESEND_API_KEY      the Resend API key (a Secret on Cloudflare)
 *   CONTACT_TO_EMAIL    the inbox that receives the messages
 *   CONTACT_FROM_EMAIL  the sender, on a domain verified in Resend,
 *                       e.g. "Lazuli Massage Therapy <noreply@lazulimassagetherapy.com>"
 * Locally they live in .env.local and .dev.vars (both ignored by git);
 * on Cloudflare the two addresses are in wrangler.jsonc "vars".
 */

const LIMITS = { name: 100, firstName: 60, lastName: 60, email: 254, phone: 30, message: 2000, offer: 40 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const field = (data: Record<string, unknown>, key: keyof typeof LIMITS) => {
  const v = data[key];
  return typeof v === "string" ? v.trim().slice(0, LIMITS[key]) : "";
};

const invalid = () => Response.json({ ok: false, error: "invalid" }, { status: 400 });

type Email = { name: string; replyTo: string; subject: string; heading: string; rows: [string, string][]; body?: [string, string] };

/** Builds the message for one of the two forms, or null if the data is not valid. */
function buildEmail(data: Record<string, unknown>): Email | null {
  const email = field(data, "email");
  const phone = field(data, "phone");
  const language = data.lang === "es" ? "Spanish" : "English";
  // Both forms require the consent checkbox (Privacy Policy + being contacted by phone, text or email).
  if (!EMAIL_RE.test(email) || (data.consent !== "on" && data.consent !== true)) return null;
  const consent = `Yes, checked on the website form (${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC)`;

  if (data.kind === "special") {
    const first = field(data, "firstName");
    const last = field(data, "lastName");
    const offer = openingSpecials.find((s) => s.id === field(data, "offer"));
    if (!first || !last || !phone || !offer) return null;
    const name = `${first} ${last}`;
    return {
      name,
      replyTo: email,
      subject: `Special sale request from ${name}: ${offer.deal.en}`,
      heading: "New grand opening special request",
      rows: [
        ["Name", name],
        ["Phone", phone],
        ["Email", email],
        ["Special", `${offer.deal.en}: ${offer.text.en}`],
        ["Language", language],
        ["Consent to contact", consent],
      ],
    };
  }

  const name = field(data, "name");
  const message = field(data, "message");
  if (!name || !message) return null;
  return {
    name,
    replyTo: email,
    subject: `Website question from ${name}`,
    heading: "New question from the website",
    rows: [
      ["Name", name],
      ["Email", email],
      ["Phone", phone || "Not given"],
      ["Language", language],
      ["Consent to contact", consent],
    ],
    body: ["Question", message],
  };
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return invalid();
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof data.website === "string" && data.website !== "") {
    return Response.json({ ok: true });
  }

  const mail = buildEmail(data);
  if (!mail) return invalid();

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const fromSetting = process.env.CONTACT_FROM_EMAIL || "Lazuli Massage Therapy <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return Response.json({ ok: false, error: "config" }, { status: 500 });
  }

  // The sender must stay on the verified domain (a visitor's own address would fail SPF/DMARC
  // and land in spam or be rejected), so only the display name shows who wrote:
  // "Ana Garcia via Lazuli <noreply@...>". Replying goes to the visitor through reply_to.
  const fromAddress = fromSetting.match(/<([^>]+)>/)?.[1] ?? fromSetting.trim();
  const displayName = mail.name.replace(/["<>\\\r\n,;]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  const from = `"${displayName} via Lazuli" <${fromAddress}>`;

  const html = `<div style="font-family:Arial,sans-serif;color:#123b68;line-height:1.5">
<h2 style="font-weight:normal">${mail.heading}</h2>
<table cellpadding="6" style="border-collapse:collapse">${mail.rows
    .map(([k, v]) => `<tr><td style="color:#56617a">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
${mail.body ? `<p style="color:#56617a;margin-top:20px">${mail.body[0]}</p>\n<p style="white-space:pre-wrap">${escapeHtml(mail.body[1])}</p>` : ""}
<p style="color:#56617a;font-size:13px">Reply to this email to answer ${escapeHtml(mail.name)} directly.</p>
</div>`;
  const text =
    mail.rows.map(([k, v]) => `${k}: ${v}`).join("\n") + (mail.body ? `\n\n${mail.body[0]}:\n${mail.body[1]}` : "");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: mail.replyTo,
      subject: mail.subject.replace(/[\r\n]+/g, " "),
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend error", res.status, await res.text());
    return Response.json({ ok: false, error: "send" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
