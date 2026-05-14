import { NextResponse } from "next/server";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

function getAccessKey(): string {
  return (
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
    ""
  );
}

export async function POST(request: Request) {
  const access_key = getAccessKey();
  if (!access_key) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Contact form is not configured on the server. In your host (e.g. Vercel → Project → Settings → Environment Variables), add WEB3FORMS_ACCESS_KEY with your Web3Forms access key, then redeploy. You can also use NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.",
      },
      { status: 503 },
    );
  }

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
