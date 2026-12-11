"use server";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactFormState["fieldErrors"] = {};

  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  if (message.length < 10) {
    fieldErrors.message = "Please enter a brief message (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors,
    };
  }

  // Optional Resend integration if RESEND_API_KEY is configured in environment
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: ["arihantshete58@gmail.com"],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}${company ? ` (${company})` : ""}`,
          text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return {
          status: "error",
          message:
            "Could not send email via mail service right now. Please email arihantshete58@gmail.com directly.",
        };
      }
    } catch {
      return {
        status: "error",
        message:
          "Network error sending message. Please email arihantshete58@gmail.com directly.",
      };
    }
  }

  return {
    status: "success",
    message:
      "Thank you! Your inquiry has been validated and recorded. For immediate contact, reach out at arihantshete58@gmail.com.",
  };
}
