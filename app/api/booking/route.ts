import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    // TODO: connect to Resend or Web3Forms once API key is configured.
    // For now, log to server console so the form works in dev.
    console.log("[booking] new request:", data);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[booking] error:", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
