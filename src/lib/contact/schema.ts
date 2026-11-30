import { z } from "zod";

// Validation rules for the contact form. The SAME limits exist as CHECK
// constraints in db/migrations/001_contact_messages.sql.
//
// Errors are codes, not sentences: the form translates them with the
// dictionary of the visitor's language.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "name").max(100, "name"),
  email: z.email("email").max(254, "email"),
  message: z.string().trim().min(10, "message").max(5000, "message"),
  locale: z.enum(["en", "es", "pt"]),
});

export type ContactField = "name" | "email" | "message";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      // A form-level problem (rate limit, server down)...
      error?: "rateLimit" | "server";
      // ...or the fields that failed validation.
      fields?: Partial<Record<ContactField, true>>;
      // What the visitor typed, so a failed submit does not erase it.
      values?: Partial<Record<ContactField, string>>;
    };
