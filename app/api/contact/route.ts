/**
 * Questions form: sends the visitor's question by email through Resend.
 *
 * Secrets and settings (never in the code):
 *   RESEND_API_KEY      the Resend API key
 *   CONTACT_TO_EMAIL    the inbox that receives the questions
 *   CONTACT_FROM_EMAIL  the sender, on a domain verified in Resend,
 *                       e.g. "Lazuli Massage Therapy <hello@lazulimassagetherapy.com>"
 * Locally they live in .env.local and .dev.vars (both ignored by git);
 * on Cloudflare they are set as secrets / variables of the Worker.
 */

const LIMITS = { name: 100, email: 254, phone: 30, message: 2000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const field = (data: Record<string, unknown>, key: keyof typeof LIMITS) => {
  const v = data[key];
  return typeof v === "string" ? v.trim().slice(0, LIMITS[key]) : "";
};

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field.
  if (typeof data.website === "string" && data.website !== "") {
    return Response.json({ ok: true });
  }

  const name = field(data, "name");
  const email = field(data, "email");
  const phone = field(data, "phone");
  const message = field(data, "message");
  const lang = data.lang === "es" ? "es" : "en";

  if (!name || !message || !EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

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
  const displayName = name.replace(/["<>\\\r\n,;]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
  const from = `"${displayName} via Lazuli" <${fromAddress}>`;

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "Not given"],
    ["Language", lang === "es" ? "Spanish" : "English"],
  ];
  const html = `<div style="font-family:Arial,sans-serif;color:#123b68;line-height:1.5">
<h2 style="font-weight:normal">New question from the website</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#56617a">${k}</td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table>
<p style="color:#56617a;margin-top:20px">Question</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>
<p style="color:#56617a;font-size:13px">Reply to this email to answer ${escapeHtml(name)} directly.</p>
</div>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nQuestion:\n${message}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: email,
      subject: `Website question from ${name.replace(/[\r\n]+/g, " ")}`,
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
