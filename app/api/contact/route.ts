import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    if (!scriptUrl) {
      console.error("GOOGLE_SCRIPT_URL is not configured");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 },
      );
    }

    // Google Apps Script web apps redirect POST requests.
    // Removing the Content-Type: application/json header avoids
    // Google interpreting this as an authenticated API call.
    const response = await fetch(scriptUrl, {
      method: "POST",
      body: JSON.stringify(body),
      redirect: "follow",
    });

    // Accept any non-5xx response as success — Google Apps Script
    // processes the data before returning/redirecting.
    if (response.status >= 500) {
      const text = await response.text();
      console.error("Google Script error:", response.status, text);
      throw new Error(`Google Script responded with ${response.status}`);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to submit form" },
      { status: 500 },
    );
  }
}
