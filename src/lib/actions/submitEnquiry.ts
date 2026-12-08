"use server";

import { headers } from "next/headers";
import { mailRow, mailParagraph, sendMail } from "@/lib/mailer";
import { forwardEnquiryToAbg } from "@/lib/abgLeads";
import { screenSubmission } from "@/lib/spamScreen";

export type EnquiryActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  /** True only when a real enquiry was emailed (not for bot-dropped fake successes), so analytics can count a lead. */
  delivered?: true;
};

export type EnquiryContext = {
  range: "golden" | "silver" | "drive";
  modelName: string;
  layoutName?: string;
  decodedExtras: { partNumber: string; name: string }[];
  colours: string[];
  decodeSucceeded: boolean;
  builderLinkRaw: string | null;
  locale: string;
};

const rangeLabel: Record<EnquiryContext["range"], string> = {
  golden: "Golden Line",
  silver: "Silver Line",
  drive: "Drive Line",
};

// Bound via .bind(null, context) in EnquireForm before being passed to
// useActionState, so `context` arrives pre-filled and only `formData` comes
// from the actual <form> submission.
export async function submitEnquiryAction(
  context: EnquiryContext,
  _prevState: EnquiryActionState,
  formData: FormData
): Promise<EnquiryActionState> {
  const name = formData.get("name")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const notes = formData.get("notes")?.toString().trim() ?? "";

  if (!name || !email) {
    return { status: "error", message: "Please fill in your name and email before sending." };
  }

  // Spam: bots get a fake success (nothing emailed or forwarded); only the
  // rate limit tells the sender "no", since a real person could trip it.
  const screen = await screenSubmission(formData, { name, email, phone, message: notes }, "enquiry");
  if (screen === "drop") return { status: "success" };
  if (screen === "captcha-failed") {
    return {
      status: "error",
      message: "Verification failed. Please refresh the page and try again, or contact us directly.",
    };
  }
  if (screen === "rate-limited") {
    return {
      status: "error",
      message: "Too many enquiries from your connection. Please try again later or contact us directly.",
    };
  }

  // Names only — the sales team doesn't need raw part numbers.
  const extraNames = context.decodedExtras.map((e) => e.name);
  const modelHeading = context.layoutName
    ? `${context.modelName} — ${context.layoutName}`
    : context.modelName;

  const html = `
    <h2>New Grand Boats Portugal Enquiry</h2>
    ${mailRow("Model", `${modelHeading} (${rangeLabel[context.range]})`)}
    ${mailRow("Name", name)}
    ${mailRow("Email", email)}
    ${mailRow("Phone", phone || "Not provided")}
    ${
      extraNames.length > 0
        ? mailRow("Configured extras", extraNames.join(", "))
        : ""
    }
    ${context.colours.length > 0 ? mailRow("Chosen colours", context.colours.join("; ")) : ""}
    ${
      !context.decodeSucceeded && context.builderLinkRaw
        ? mailRow("Note", "Builder link present but could not be fully decoded — extras above may be incomplete.")
        : ""
    }
    <hr/>
    <p><strong>Notes:</strong></p>
    ${notes ? mailParagraph(notes) : "<p><em>None provided</em></p>"}
    <hr/>
    <p style="color:#888;font-size:12px;">Submitted ${new Date().toISOString()}${
      context.builderLinkRaw ? ` · builderLink: ${context.builderLinkRaw}` : ""
    }</p>
  `;

  try {
    await sendMail({
      subject: `New Enquiry: ${modelHeading}`,
      html,
      replyTo: { name, email },
    });
  } catch (err) {
    console.error("[EnquireForm] email send failed:", err);
    return {
      status: "error",
      message: "Something went wrong sending your enquiry. Please try again or contact us directly.",
    };
  }

  // Only delivered enquiries are forwarded. Fire-and-forget: the helper never
  // throws, and the long-lived pm2 Node process lets it finish after we reply.
  let referer: string | null = null;
  try {
    referer = (await headers()).get("referer");
  } catch {}
  void forwardEnquiryToAbg({
    name,
    email,
    phone,
    notes,
    interest: `${modelHeading} (${rangeLabel[context.range]})`,
    extraNames,
    colours: context.colours,
    decodeSucceeded: context.decodeSucceeded,
    builderLinkRaw: context.builderLinkRaw,
    locale: context.locale,
    sourceUrl: referer && /^https?:\/\//.test(referer) ? referer : null,
  });

  return { status: "success", delivered: true };
}
