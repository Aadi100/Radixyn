import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional(),
  type: z.string().trim().max(40).optional(),
  budget: z.string().trim().max(40).optional(),
  timeline: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10, "Message needs at least 10 characters").max(2000),
  website: z.string().max(200).optional(), // honeypot, real users leave it empty
});

export const sendInquiry = createServerFn({ method: "POST" })
  .inputValidator(inquirySchema)
  .handler(async ({ data }) => {
    if (data.website) return { ok: true as const }; // bot: pretend success
    const key = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL ?? "Radixyn <onboarding@resend.dev>";
    if (!key || !to) return { ok: false as const, reason: "not_configured" as const };

    const text = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company ?? "-"}`,
      `Project type: ${data.type ?? "-"}`,
      `Budget: ${data.budget ?? "-"}`,
      `Timeline: ${data.timeline ?? "-"}`,
      "",
      data.message,
    ].join("\n");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: `New inquiry from ${data.name}`, text }),
    });
    if (!res.ok) return { ok: false as const, reason: "send_failed" as const };
    return { ok: true as const };
  });
