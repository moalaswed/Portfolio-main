export async function onRequestPost({ request, env }) {
  if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL) {
    return new Response("Contact service is not configured.", { status: 503 });
  }

  let data;
  try {
    data = await request.formData();
  } catch {
    return new Response("Invalid form.", { status: 400 });
  }
  const name = data.get("name");
  const email = data.get("SenderEmail");
  const message = data.get("message");
  const service = data.get("service") || "General question";
  if (![name, email, message].every((value) => typeof value === "string" && value.trim())) {
    return new Response("Required fields are missing.", { status: 400 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Contact Form <onboarding@resend.dev>",
        to: [env.CONTACT_EMAIL],
        subject: "New message from " + name + " via Contact Form",
        reply_to: email,
        text: "From: " + name + "\nEmail: " + email + "\nService: " + service + "\n\nMessage:\n" + message,
      }),
    });
    if (!response.ok) return new Response("Email delivery failed.", { status: 502 });
    return new Response(null, { status: 204 });
  } catch {
    return new Response("Email delivery failed.", { status: 502 });
  }
}
