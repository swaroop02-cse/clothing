import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Image as ImageIcon, Film } from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import AdminShell from "@/components/AdminShell";
import AdminMediaUploadClient from "@/components/AdminMediaUploadClient";

export const dynamic = "force-dynamic";

export default async function AdminUploadPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      username={session.username}
      title="Upload Images & Videos"
      subtitle="Upload boutique photos (up to 500 MB) and videos (up to 1 GB) with automatic public gallery sync"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-5 flex items-start gap-3.5">
            <ImageIcon className="h-5 w-5 text-[#C8A96B] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg">Image Uploads</h2>
              <p className="text-xs text-[#77716D] mt-1">
                Supported: <strong>JPG, JPEG, PNG, WEBP</strong> • Target limit:{" "}
                <strong>500 MB per image</strong> • Validated via binary file signature.
              </p>
            </div>
          </div>
          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-5 flex items-start gap-3.5">
            <Film className="h-5 w-5 text-[#B76E79] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-lg">Video Uploads</h2>
              <p className="text-xs text-[#77716D] mt-1">
                Supported: <strong>MP4, MOV, WEBM</strong> • Target limit:{" "}
                <strong>1 GB per video</strong> • Streamed via HTTP 206 byte-range delivery.
              </p>
            </div>
          </div>
        </div>

        <AdminMediaUploadClient />

        <div className="flex justify-end">
          <Link
            href="/admin/gallery"
            className="inline-flex items-center gap-2 border border-[#1A1A1A] bg-[#FFFDF9] hover:bg-[#1A1A1A] hover:text-[#FFFDF9] px-5 py-2.5 text-xs tracking-[0.14em] uppercase font-medium transition-colors"
          >
            Open Gallery Manager
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
