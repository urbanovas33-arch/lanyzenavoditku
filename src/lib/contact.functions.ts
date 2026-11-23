import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

const OWNER_EMAIL = "petrau@volny.cz";
const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_mail/gmail/v1";

const schema = z.object({
  name: z.string().trim().min(1).max(200),
  dog: z.string().trim().max(200).default(""),
  training: z.string().trim().max(100).default(""),
  message: z.string().trim().max(2000).default(""),
});

const b64 = (s: string) =>
  btoa(Array.from(new TextEncoder().encode(s), (b) => String.fromCharCode(b)).join(""));
const header = (v: string) => (/^[\x00-\x7F]*$/.test(v) ? v : `=?UTF-8?B?${b64(v)}?=`);
const clean = (v: string) => v.replace(/[\r\n]+/g, " ");

async function notifyOwner(d: z.infer<typeof schema>) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const gmailKey = process.env["GOOGLE_MAIL_API_KEY"];
  if (!lovableKey || !gmailKey) throw new Error("Missing email credentials");
  const body = [
    "Nová přihláška z webu Lanýže na vodítku:",
    "",
    `Jméno/Příjmení: ${d.name}`,
    `Jméno pejska: ${d.dog || "-"}`,
    `Vybráno: ${d.training || "-"}`,
    "",
    "Zpráva:",
    d.message || "-",
  ].join("\r\n");
  const email = [
    `To: ${OWNER_EMAIL}`,
    `Subject: ${header(clean(`Nová přihláška: ${d.name}`))}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    b64(body),
  ].join("\r\n");
  const raw = b64(email).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const res = await fetch(`${GATEWAY_URL}/users/me/messages/send`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": gmailKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw }),
  });
  if (!res.ok) throw new Error(`Gmail send failed [${res.status}]: ${await res.text()}`);
}

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => schema.parse(input))
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
    const supabase = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          const h = new Headers(init?.headers);
          if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
          h.set("apikey", key);
          return fetch(input, { ...init, headers: h });
        },
      },
    });

    const { error } = await supabase.from("contact_submissions").insert({
      name: data.name,
      dog_name: data.dog,
      training: data.training,
      message: data.message,
    });

    if (error) {
      return { ok: false as const, error: "submission-failed" };
    }
    try {
      await notifyOwner(data);
    } catch (e) {
      console.error(e);
    }
    return { ok: true as const };
  });
