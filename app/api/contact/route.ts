import { NextResponse } from "next/server";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Last resort if `WEB3FORMS_ACCESS_KEY` / `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`
 * are not set on the host (e.g. Vercel). Prefer setting the env var and
 * restricting the key by domain in the Web3Forms dashboard.
 */
const FALLBACK_WEB3FORMS_ACCESS_KEY =
  "b3dfb7a8-f9fb-4647-bb7d-28fe51d4e996";

function getAccessKey(): string {
  return (
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    FALLBACK_WEB3FORMS_ACCESS_KEY
  );
}

export async function POST(request: Request) {
  const access_key = getAccessKey();

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const body = json as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const botcheck = typeof body.botcheck === "string" ? body.botcheck : "";

  if (botcheck !== "") {
    return NextResponse.json({ success: true });
  }

  if (name.length < 2 || !email.includes("@") || message.length < 4) {
    return NextResponse.json(
      { success: false, message: "Please fill in all fields correctly." },
      { status: 400 },
    );
  }

  const upstream = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key,
      name,
      email,
      message,
      subject: `Portfolio: message from ${name}`,
      from_name: name,
      botcheck: "",
    }),
  });

  const data = (await upstream.json().catch(() => ({}))) as {
    success?: boolean;
    message?: string;
  };

  if (!upstream.ok || data.success !== true) {
    return NextResponse.json(
      {
        success: false,
        message:
          typeof data.message === "string" && data.message.length > 0
            ? data.message
            : "Something went wrong sending your message. Try again or use email.",
      },
      { status: upstream.ok ? 502 : upstream.status },
    );
  }

  return NextResponse.json({
    success: true,
    message: data.message,
  });
}
