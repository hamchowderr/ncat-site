import { NextResponse } from "next/server";
import { betaSetup, sendToApp } from "@/lib/beta";
import { blobLeads, resendMissed } from "@/lib/leads";

/**
 * Daily (vercel.json): sends beta sign-ups the app missed (kept in Blob with inApp false)
 * to the app's Beta Testers page again, so an app outage or a wrong TAKEWON_BETA_URL
 * loses nobody once it is fixed.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ ok: false }, { status: 401 });
  if (!process.env.BLOB_READ_WRITE_TOKEN || !betaSetup()) return NextResponse.json({ ok: true, sent: 0, waiting: 0 });
  const result = await resendMissed(blobLeads, (v) => sendToApp(v, null));
  if (result.waiting) console.error("leads: the app still misses beta sign-ups", result);
  else console.log("leads: resent beta sign-ups", result);
  return NextResponse.json({ ok: true, ...result });
}
