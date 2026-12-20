import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getEnquiries } from "@/lib/db";
import AdminShell from "@/components/AdminShell";
import AdminSectionManager from "@/components/AdminSectionManager";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell username={session.username} title="Customer Enquiries" subtitle="Review and update customer enquiry statuses">
      <AdminSectionManager section="enquiries" initialEnquiries={getEnquiries()} />
    </AdminShell>
  );
}
