import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getAppointments } from "@/lib/db";
import AdminShell from "@/components/AdminShell";
import AdminSectionManager from "@/components/AdminSectionManager";

export const dynamic = "force-dynamic";

export default async function AdminAppointmentsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell username={session.username} title="Appointment Requests" subtitle="Manage customer consultation and fitting requests">
      <AdminSectionManager section="appointments" initialAppointments={getAppointments()} />
    </AdminShell>
  );
}
