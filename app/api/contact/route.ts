import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/app/lib/supabase/admin";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    // Dual-write: Google Sheets + Supabase (both run in parallel)
    const promises: Promise<unknown>[] = [];

    // 1. Google Sheets (existing)
    if (scriptUrl) {
      promises.push(
        fetch(scriptUrl, {
          method: "POST",
          body: JSON.stringify(body),
          redirect: "follow",
        }).catch((err) => {
          console.error("Google Sheets write failed:", err);
          // Don't throw — let Supabase write continue
        }),
      );
    } else {
      console.warn("GOOGLE_SCRIPT_URL is not configured — skipping Sheets");
    }

    // 2. Supabase (new)
    if (supabaseUrl && supabaseUrl !== "your-supabase-url-here") {
      const adminClient = createAdminClient();
      promises.push(
        (async () => {
          try {
            const { error } = await adminClient.from("enquiries").insert({
              name: body.name || "",
              email: body.email || "",
              company: body.company || "",
              job_title: body.jobTitle || "",
              country: body.country || "",
              phone: body.phone || "",
              reason: body.reason || "",
              industry: body.industry || "",
              assets: body.assets || "",
              data_method: body.dataMethod || "",
              message: body.message || "",
              status: "new",
            });
            if (error) {
              console.error("Supabase write failed:", error);
            }
          } catch (err) {
            console.error("Supabase write failed:", err);
            // Don't throw — let Google Sheets write continue
          }
        })(),
      );
    }

    // Wait for all writes to complete
    await Promise.allSettled(promises);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit form" },
      { status: 500 },
    );
  }
}
