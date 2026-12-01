import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const contactSchema = z.object({
  name: z.string().trim().min(1).max(200),
  dog: z.string().trim().max(200).default(""),
  training: z.string().trim().max(100).default(""),
  message: z.string().trim().max(2000).default(""),
});

export async function submitContact(input: z.input<typeof contactSchema>) {
  const data = contactSchema.parse(input);
  const { error } = await supabase.from("contact_submissions").insert({
    name: data.name,
    dog_name: data.dog,
    training: data.training,
    message: data.message,
  });
  if (error) throw new Error("Contact submission failed");
}