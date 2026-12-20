import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getBusinessSettings } from "@/lib/db";
import { getGooglePlacesStatus } from "@/lib/google-places";
import AdminShell from "@/components/AdminShell";
import AdminSectionManager from "@/components/AdminSectionManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return (
    <AdminShell username={session.username} title="Website & Google Settings" subtitle="Configure contact info, hours, SEO metadata, and Google Places API">
      <AdminSectionManager
        section="settings"
        initialSettings={getBusinessSettings()}
        initialGoogleStatus={getGooglePlacesStatus()}
      />
    </AdminShell>
  );
}
