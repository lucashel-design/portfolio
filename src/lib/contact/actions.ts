"use server";
// Server Action: this function runs only on the server, but the form can
// call it directly. It works even with JavaScript disabled.

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { Resend } from "resend";
import { getDb } from "@/lib/db";
import { contactSchema, type ContactField, type ContactState } from "./schema";

const MAX_PER_HOUR = 3;
const MIN_FILL_MS = 3000; // a human needs more than 3 seconds to fill the form

function hashIp(ip: string) {
  const salt = process.env.IP_HASH_SALT ?? "";
  return createHash("sha256").update(ip + salt).digest("hex");
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // --- 1. Anti-spam, silent: bots get a "success" and learn nothing --------
  const honeypot = formData.get("website");
  const startedAt = Number(formData.get("startedAt"));
  const tooFast = startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS;
  if (honeypot || tooFast) return { status: "success" };

  // --- 2. Validation (same rules as the database) -------------------------
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = contactSchema.safeParse({ ...values, locale: formData.get("locale") });
  if (!parsed.success) {
    const fields: Partial<Record<ContactField, true>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "name" || field === "email" || field === "message") fields[field] = true;
    }
    return { status: "error", fields, values };
  }
  const data = parsed.data;

  const sql = getDb();
  if (!sql) {
    console.error("[contact] DATABASE_URL is not set");
    return { status: "error", error: "server", values };
  }

  try {
    // --- 3. Rate limit: count this visitor's messages in the last hour -----
    const forwarded = (await headers()).get("x-forwarded-for") ?? "";
    const ipHash = hashIp(forwarded.split(",")[0].trim() || "unknown");

    const [{ count }] = (await sql`
      select count(*)::int as count
      from contact_messages
      where ip_hash = ${ipHash} and created_at > now() - interval '1 hour'
    `) as { count: number }[];
    if (count >= MAX_PER_HOUR) return { status: "error", error: "rateLimit", values };

    // --- 4. Save FIRST: the database is the source of truth ----------------
    // The sql`...` tag sends values as parameters, never glued into the SQL
    // string, so SQL injection is impossible.
    await sql`
      insert into contact_messages (name, email, message, locale, ip_hash)
      values (${data.name}, ${data.email}, ${data.message}, ${data.locale}, ${ipHash})
    `;
  } catch (error) {
    console.error("[contact] database error", error);
    return { status: "error", error: "server", values };
  }

  // --- 5. Then notify. If the email fails, the message is already saved. --
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (apiKey && to) {
    try {
      // The Resend SDK reports API failures (invalid key, unverified sender,
      // quota) by returning { error } instead of throwing, so check it too.
      const { error } = await new Resend(apiKey).emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to,
        replyTo: data.email, // "Reply" in your mail app answers the visitor
        subject: `New message from ${data.name} (${data.locale.toUpperCase()})`,
        text: `${data.name} <${data.email}>\n\n${data.message}`,
      });
      if (error) {
        console.error("[contact] email notification failed (message is saved)", error);
      }
    } catch (error) {
      // Network errors and other unexpected failures still throw.
      console.error("[contact] email notification failed (message is saved)", error);
    }
  }

  return { status: "success" };
}
