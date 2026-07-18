import { NextResponse } from "next/server";

// Receives a discovery-form submission and emails it to 6amarj.
// v1: email only (no database). Wiring a Sheet/Airtable is a deferred phase-2 step.

export type LeadPayload = {
  name?: string;
  email?: string;
  projectType?: string;
  genre?: string;
  links?: string;
  budget?: string;
  notes?: string;
};

const TO = process.env.LEAD_TO_EMAIL || "ceo@6amarjbeats.com";
const FROM = process.env.LEAD_FROM_EMAIL || "onboarding@6amarjbeats.com";

function renderEmail(lead: LeadPayload): string {
  const row = (label: string, value?: string) =>
    value ? `<tr><td style="padding:4px 12px 4px 0;color:#888">${label}</td><td>${escapeHtml(value)}</td></tr>` : "";
  return `
    <div style="font-family:system-ui,sans-serif;font-size:15px;color:#111">
      <h2 style="margin:0 0 12px">New discovery lead</h2>
      <table style="border-collapse:collapse">
        ${row("Name", lead.name)}
        ${row("Email", lead.email)}
        ${row("Project", lead.projectType)}
        ${row("Genre", lead.genre)}
        ${row("Budget", lead.budget)}
        ${row("Links", lead.links)}
        ${row("Notes", lead.notes)}
      </table>
    </div>`;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}

export async function POST(request: Request) {
  let lead: LeadPayload;
  try {
    lead = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;

  // No key yet (local dev / pre-launch): log the lead so the funnel still works end-to-end.
  if (!key) {
    console.log("[lead] (email skipped — no RESEND_API_KEY)", lead);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `6amarj <${FROM}>`,
        to: [TO],
        reply_to: lead.email,
        subject: `New lead — ${lead.name || "Unknown"} · ${lead.projectType || "project"}`,
        html: renderEmail(lead),
      }),
    });
    if (!res.ok) {
      // Email is best-effort — never block the booking. Log the lead and move on.
      console.error("[lead] resend error (lead still captured)", await res.text(), lead);
      return NextResponse.json({ ok: true, delivered: false });
    }
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[lead] send failed (lead still captured)", err, lead);
    return NextResponse.json({ ok: true, delivered: false });
  }
}
