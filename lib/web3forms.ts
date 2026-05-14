export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  botcheck?: string;
};

export type ContactSubmitResult =
  | { ok: true; message?: string }
  | { ok: false; message: string };

/**
 * Sends the contact form via the server route `/api/contact` (Web3Forms key stays on the server).
 */
export async function submitContactForm(
  payload: ContactPayload,
): Promise<ContactSubmitResult> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      message: payload.message.trim(),
      botcheck: payload.botcheck ?? "",
    }),
  });

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    return { ok: false, message: "Could not read the server response." };
  }

  const obj = data as { success?: boolean; message?: string };

  if (!res.ok || obj.success !== true) {
    return {
      ok: false,
      message:
        typeof obj.message === "string" && obj.message.length > 0
          ? obj.message
          : "Something went wrong. Please try again or email directly.",
    };
  }

  return { ok: true, message: obj.message };
}
