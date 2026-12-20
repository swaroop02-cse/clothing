import { NextResponse } from "next/server";
import { createAppointment, getAppointments } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ appointments: getAppointments() });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customer_name = String(body.customer_name || "").trim();
    const mobile = String(body.mobile || "").trim();
    const service = String(body.service || "").trim();
    const preferred_date = String(body.preferred_date || "").trim();
    const preferred_time = String(body.preferred_time || "").trim();
    const requirements = String(body.requirements || "").trim();

    if (customer_name.length < 2 || customer_name.length > 100) {
      return NextResponse.json({ error: "Please enter a valid customer name." }, { status: 400 });
    }

    const digits = mobile.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
    }

    if (!service || !preferred_date || !preferred_time) {
      return NextResponse.json(
        { error: "Service, preferred date, and preferred time are required." },
        { status: 400 }
      );
    }

    const today = new Date().toISOString().split("T")[0];
    if (preferred_date < today) {
      return NextResponse.json(
        { error: "Preferred date cannot be in the past." },
        { status: 400 }
      );
    }

    const appointment = createAppointment({
      customer_name,
      mobile,
      service,
      preferred_date,
      preferred_time,
      requirements: requirements.slice(0, 1000),
    });

    return NextResponse.json({ appointment }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
