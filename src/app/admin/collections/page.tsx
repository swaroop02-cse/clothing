import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getCollections } from "@/lib/db";
import AdminShell from "@/components/AdminShell";
import AdminSectionManager from "@/components/AdminSectionManager";

export const dynamic = "force-dynamic";

export default async function AdminCollectionsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell username={session.username} title="Collections Management" subtitle="Create, publish, unpublish, and manage boutique collections">
      <AdminSectionManager section="collections" initialCollections={getCollections(true)} />
    </AdminShell>
  );
}
