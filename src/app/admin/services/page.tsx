import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getServices } from "@/lib/db";
import AdminShell from "@/components/AdminShell";
import AdminSectionManager from "@/components/AdminSectionManager";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell username={session.username} title="Services Management" subtitle="Manage stitching, maggam work, embroidery, and boutique services">
      <AdminSectionManager section="services" initialServices={getServices(true)} />
    </AdminShell>
  );
}
