import { NextResponse } from "next/server";
import { createEnquiry, getEnquiries } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ enquiries: getEnquiries() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customer_name = String(body.customer_name || "").trim();
    const mobile = String(body.mobile || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "General Boutique Enquiry").trim();
    const message = String(body.message || "").trim();

    if (customer_name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }
    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
    }
    if (message.length < 5) {
      return NextResponse.json({ error: "Please enter your message." }, { status: 400 });
    }

    const enquiry = createEnquiry({
      customer_name: customer_name.slice(0, 100),
      mobile: mobile.slice(0, 20),
      email: email.slice(0, 120),
      subject: subject.slice(0, 150),
      message: message.slice(0, 1500),
    });

    return NextResponse.json({ enquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
