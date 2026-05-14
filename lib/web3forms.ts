const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export function getWeb3FormsAccessKey(): string {
  return process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
}

export type Web3FormsPayload = {
  name: string;
  email: string;
  message: string;
  /** Honeypot — must stay empty */
  botcheck?: string;
};

export type Web3FormsResult =
  | { ok: true; message?: string }
  | { ok: false; message: string };

export async function submitWeb3Form(
  payload: Web3FormsPayload,
): Promise<Web3FormsResult> {
  const access_key = getWeb3FormsAccessKey();
  if (!access_key) {
    return {
      ok: false,
      message:
        "Contact form is not configured. Add NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to your environment.",
    };
  }

  const body = {
    access_key,
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
    subject: `Portfolio: message from ${payload.name.trim()}`,
    from_name: payload.name.trim(),
    botcheck: payload.botcheck ?? "",
  };

  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    return { ok: false, message: "Invalid response from form service." };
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
