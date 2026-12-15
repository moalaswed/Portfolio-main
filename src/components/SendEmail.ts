"use server";
import { Resend } from "resend";
import { dictionaries } from "@/config/dictionaries";
import { getDictionary } from "@/lib/locale";

// EMAIL SENDING FUNCTIONALITY
// ADD RESEND_API_KEY AND CONTACT_EMAIL IN YOUR .env.local FILE

export const SendEmail = async (formdata: FormData): Promise<{ error?: string }> => {
  const { required, failed } = (await getDictionary()).contact;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "your_resend_api_key_here") {
    console.error("[SendEmail] RESEND_API_KEY is not set.");
    return { error: failed };
  }

  const recipient = process.env.CONTACT_EMAIL;
  if (!recipient) {
    console.error("[SendEmail] CONTACT_EMAIL is not set.");
    return { error: failed };
  }

  const message = formdata.get("message");
  const name = formdata.get("name");
  const SenderEmail = formdata.get("SenderEmail");
  // Always in English, so the inbox reads the same whatever language the visitor used
  const service =
    dictionaries.en.services.items.find(
      (item) => item.id === formdata.get("service")
    )?.title ?? dictionaries.en.contact.generalQuestion;

  if (!name || !SenderEmail || !message) {
    return { error: required };
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: "Contact Form <onboarding@resend.dev>",
      to: recipient,
      subject: `New message from ${name} via Contact Form`,
      reply_to: `${SenderEmail}`,
      text: `From: ${name}\nEmail: ${SenderEmail}\nService: ${service}\n\nMessage:\n${message}`,
    });
  } catch (error) {
    console.error("[SendEmail] Resend API error:", error);
    return { error: failed };
  }

  return {};
};

