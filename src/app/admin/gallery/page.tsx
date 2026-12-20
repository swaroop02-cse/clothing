import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getGalleryItems } from "@/lib/db";
import AdminShell from "@/components/AdminShell";
import AdminGalleryManager from "@/components/AdminGalleryManager";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const items = getGalleryItems(true);

  return (
    <AdminShell
      username={session.username}
      title="Gallery Management"
      subtitle="Search, filter, edit, reorder, publish/unpublish, and bulk manage all boutique media"
    >
      <AdminGalleryManager initialItems={items} />
    </AdminShell>
  );
}
