import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/app/lib/supabase/admin";

const sendEmailNotification = async (body: Record<string, unknown>) => {
  const apiKey = process.env.RESEND_API_KEY;
  const toAddress = process.env.NOTIFY_EMAIL;
  const fromAddress = process.env.NOTIFY_FROM;


  if (!apiKey || !toAddress) {
    console.warn(
      "RESEND_API_KEY or NOTIFY_EMAIL is not configured — skipping mail notification",
    );
    return;
  }

  const plainText = `
New contact enquiry received.

Name: ${body.name || "N/A"}
Email: ${body.email || "N/A"}
Company: ${body.company || "N/A"}
Job Title: ${body.jobTitle || "N/A"}
Country: ${body.country || "N/A"}
Phone: ${body.phone || "N/A"}
Reason: ${body.reason || "N/A"}
Industry: ${body.industry || "N/A"}
Assets: ${body.assets || "N/A"}
Current Data Method: ${body.dataMethod || "N/A"}

Message:
${body.message || "(no message)"}
`;

  const htmlContent = `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>New Contact Enquiry</h2>

      <p><strong>Name:</strong> ${body.name || "N/A"}</p>
      <p><strong>Email:</strong> ${body.email || "N/A"}</p>
      <p><strong>Company:</strong> ${body.company || "N/A"}</p>
      <p><strong>Job Title:</strong> ${body.jobTitle || "N/A"}</p>
      <p><strong>Country:</strong> ${body.country || "N/A"}</p>
      <p><strong>Phone:</strong> ${body.phone || "N/A"}</p>
      <p><strong>Reason:</strong> ${body.reason || "N/A"}</p>
      <p><strong>Industry:</strong> ${body.industry || "N/A"}</p>
      <p><strong>Assets:</strong> ${body.assets || "N/A"}</p>
      <p><strong>Current Data Method:</strong> ${body.dataMethod || "N/A"}</p>

      <hr />

      <h3>Message</h3>
      <p>${body.message || "(no message)"}</p>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `ARAX Website <${fromAddress}>`,
      to: [toAddress],
      subject: "New ARAX Contact Enquiry",
      text: plainText,
      html: htmlContent,
    }),
  });

  if (!response.ok) {
    const bodyText = await response.text();

    console.error(
      "Resend email request failed:",
      response.status,
      response.statusText,
      bodyText,
    );

    throw new Error(`Resend email failed: ${response.status}`);
  }

  console.log("Email sent successfully");
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    const promises: Promise<unknown>[] = [];

    // 1. Google Sheets Write
    if (scriptUrl) {
      promises.push(
        fetch(scriptUrl, {
          method: "POST",
          body: JSON.stringify(body),
          redirect: "follow",
        }).catch((err) => {
          console.error("Google Sheets write failed:", err);
        }),
      );
    } else {
      console.warn(
        "GOOGLE_SCRIPT_URL is not configured — skipping Google Sheets",
      );
    }

    // 2. Supabase Write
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
          }
        })(),
      );
    }

    // 3. Email Notification
    promises.push(
      sendEmailNotification(body).catch((err) => {
        console.error("Email notification failed:", err);
      }),
    );

    // Wait for all tasks
    await Promise.allSettled(promises);

    return NextResponse.json({
      success: true,
      message: "Form submitted successfully",
    });
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      {
        error: "Failed to submit form",
      },
      {
        status: 500,
      },
    );
  }
}
