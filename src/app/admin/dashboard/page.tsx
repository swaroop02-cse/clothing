import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Image as ImageIcon,
  Film,
  Eye,
  EyeOff,
  Layers,
  MessageSquare,
  Calendar,
  Upload,
  ArrowRight,
} from "lucide-react";
import { getAdminSession } from "@/lib/auth";
import {
  getAppointments,
  getCollections,
  getEnquiries,
  getGalleryItems,
} from "@/lib/db";
import AdminShell from "@/components/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const gallery = getGalleryItems(true);
  const collections = getCollections(true);
  const enquiries = getEnquiries();
  const appointments = getAppointments();

  const totalImages = gallery.filter((g) => g.media_type !== "video").length;
  const totalVideos = gallery.filter((g) => g.media_type === "video").length;
  const publishedImages = gallery.filter(
    (g) => g.media_type !== "video" && g.is_published === 1
  ).length;
  const unpublishedImages = gallery.filter(
    (g) => g.media_type !== "video" && g.is_published === 0
  ).length;
  const newEnquiries = enquiries.filter((e) => e.status === "new").length;
  const pendingAppointments = appointments.filter((a) => a.status === "pending").length;

  const stats = [
    { label: "Total Images", value: totalImages, icon: ImageIcon, href: "/admin/gallery" },
    { label: "Total Videos", value: totalVideos, icon: Film, href: "/admin/gallery" },
    { label: "Published Images", value: publishedImages, icon: Eye, href: "/admin/gallery" },
    { label: "Unpublished Images", value: unpublishedImages, icon: EyeOff, href: "/admin/gallery" },
    { label: "Total Collections", value: collections.length, icon: Layers, href: "/admin/collections" },
    { label: "New Enquiries", value: newEnquiries, icon: MessageSquare, href: "/admin/enquiries" },
    { label: "Pending Appointments", value: pendingAppointments, icon: Calendar, href: "/admin/appointments" },
  ];

  const recentUploads = gallery.slice(0, 5);
  const recentEnquiries = enquiries.slice(0, 5);

  return (
    <AdminShell
      username={session.username}
      title="Dashboard Overview"
      subtitle="Live boutique statistics, recent uploads, and customer enquiries"
    >
      <div className="space-y-8">
        {/* Quick Upload Banner */}
        <div className="bg-[#1A1A1A] text-[#FFFDF9] p-6 border border-[#C8A96B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#C8A96B]">
              Boutique Media Studio
            </p>
            <h2 className="font-serif text-2xl mt-1">
              Upload New Collection Photos or Videos
            </h2>
            <p className="text-xs text-[#EAE1D7]/75 mt-1">
              Images up to 500 MB and videos up to 1 GB are uploaded via resumable 4 MB chunks.
            </p>
          </div>
          <Link
            href="/admin/upload"
            className="inline-flex items-center justify-center gap-2 bg-[#C8A96B] text-[#1A1A1A] hover:bg-[#FFFDF9] px-5 py-3 text-xs tracking-[0.16em] uppercase font-semibold shrink-0 transition-colors"
          >
            <Upload className="h-4 w-4" />
            Go to Upload Page
          </Link>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {stats.map((st) => {
            const Icon = st.icon;
            return (
              <Link
                key={st.label}
                href={st.href}
                className="bg-[#FFFDF9] border border-[#EAE1D7] hover:border-[#C8A96B] p-5 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between text-[#77716D]">
                  <span className="text-[11px] uppercase tracking-wider">{st.label}</span>
                  <Icon className="h-4 w-4 text-[#C8A96B]" />
                </div>
                <p className="font-serif text-3xl text-[#1A1A1A]">{st.value}</p>
              </Link>
            );
          })}
        </div>

        {/* Recent Uploads & Recent Enquiries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F5EFE7] pb-3">
              <h3 className="font-serif text-xl">Recent Uploads</h3>
              <Link
                href="/admin/gallery"
                className="text-xs text-[#C8A96B] hover:text-[#1A1A1A] inline-flex items-center gap-1"
              >
                Manage All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {recentUploads.length === 0 ? (
              <p className="text-xs text-[#77716D]">No uploads yet.</p>
            ) : (
              <div className="space-y-3">
                {recentUploads.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 border-b border-[#F5EFE7] last:border-b-0 pb-2.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.media_type === "video" ? (
                        <video
                          src={item.image_url}
                          className="h-11 w-11 object-cover bg-[#1A1A1A] shrink-0"
                        />
                      ) : (
                        <img
                          src={item.image_url}
                          alt={item.title}
                          className="h-11 w-11 object-cover bg-[#F5EFE7] shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate">{item.title}</p>
                        <p className="text-[11px] text-[#77716D]">
                          {item.category} • {item.is_published ? "Published" : "Unpublished"}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#77716D] shrink-0">
                      {item.media_type.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F5EFE7] pb-3">
              <h3 className="font-serif text-xl">Recent Customer Enquiries</h3>
              <Link
                href="/admin/enquiries"
                className="text-xs text-[#C8A96B] hover:text-[#1A1A1A] inline-flex items-center gap-1"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {recentEnquiries.length === 0 ? (
              <p className="text-xs text-[#77716D]">No customer enquiries yet.</p>
            ) : (
              <div className="space-y-3">
                {recentEnquiries.map((q) => (
                  <div
                    key={q.id}
                    className="border-b border-[#F5EFE7] last:border-b-0 pb-2.5 space-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium">{q.customer_name}</p>
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#F5EFE7] border border-[#EAE1D7]">
                        {q.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#B76E79]">{q.subject}</p>
                    <p className="text-[11px] text-[#77716D] truncate">{q.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
