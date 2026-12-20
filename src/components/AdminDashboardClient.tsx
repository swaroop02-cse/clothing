"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  Calendar,
  MessageSquare,
  Image as ImageIcon,
  Layers,
  Scissors,
  Star,
  Settings,
  Trash2,
  Loader2,
  CheckCircle2,
  ArrowLeft,
  RefreshCw,
  MapPin,
} from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/constants";
import AdminMediaUploader from "@/components/AdminMediaUploader";
import type {
  AppointmentItem,
  BusinessSettingsMap,
  CollectionItem,
  EnquiryItem,
  GalleryItem,
  GooglePlacesCache,
  ServiceItem,
  TestimonialItem,
} from "@/lib/db";

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialUsername?: string;
}

type TabKey =
  | "appointments"
  | "enquiries"
  | "gallery"
  | "collections"
  | "services"
  | "testimonials"
  | "google"
  | "settings";

interface GoogleStatusPayload {
  configured: boolean;
  hasApiKey: boolean;
  hasPlaceId: boolean;
  placeId: string;
  cache: GooglePlacesCache | null;
}

interface OverviewData {
  appointments: AppointmentItem[];
  enquiries: EnquiryItem[];
  collections: CollectionItem[];
  services: ServiceItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  settings: BusinessSettingsMap;
}

export default function AdminDashboardClient({
  initialAuthenticated,
  initialUsername = "",
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState(initialUsername);
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<TabKey>("appointments");
  const [data, setData] = useState<OverviewData | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Google Places state
  const [googleStatus, setGoogleStatus] = useState<GoogleStatusPayload | null>(null);
  const [placeIdInput, setPlaceIdInput] = useState("");
  const [googleRefreshing, setGoogleRefreshing] = useState(false);

  // Collection form
  const [colTitle, setColTitle] = useState("");
  const [colCategory, setColCategory] = useState("");
  const [colDesc, setColDesc] = useState("");
  const [colImg, setColImg] = useState("/images/about-atelier.jpg");

  // Service form
  const [srvCat, setSrvCat] = useState<"stitching" | "maggam" | "materials">("stitching");
  const [srvTitle, setSrvTitle] = useState("");
  const [srvDesc, setSrvDesc] = useState("");
  const [srvBadge, setSrvBadge] = useState("");

  // Testimonial form
  const [revName, setRevName] = useState("");
  const [revLocation, setRevLocation] = useState("Visakhapatnam");
  const [revService, setRevService] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revQuote, setRevQuote] = useState("");
  const [revVerified, setRevVerified] = useState(true);

  // Settings form
  const [settingsForm, setSettingsForm] = useState<BusinessSettingsMap | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const loadOverview = useCallback(async () => {
    const [res, gRes] = await Promise.all([
      fetch("/api/admin/overview"),
      fetch("/api/admin/google"),
    ]);
    if (res.status === 401) {
      setAuthenticated(false);
      return;
    }
    const json = (await res.json()) as OverviewData;
    setData(json);
    setSettingsForm(json.settings);
    if (gRes.ok) {
      const gJson = (await gRes.json()) as GoogleStatusPayload;
      setGoogleStatus(gJson);
      setPlaceIdInput(gJson.placeId || "");
    }
    setLoadingData(false);
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    let cancelled = false;
    Promise.all([fetch("/api/admin/overview"), fetch("/api/admin/google")])
      .then(async ([res, gRes]) => {
        if (cancelled) return;
        if (res.status === 401) {
          setAuthenticated(false);
          return;
        }
        const json = (await res.json()) as OverviewData;
        const gJson = gRes.ok ? ((await gRes.json()) as GoogleStatusPayload) : null;
        if (!cancelled) {
          setData(json);
          setSettingsForm(json.settings);
          if (gJson) {
            setGoogleStatus(gJson);
            setPlaceIdInput(gJson.placeId || "");
          }
          setLoadingData(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingData(false);
      });
    return () => {
      cancelled = true;
    };
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: loginUser, password: loginPass }),
      });
      const json = await res.json();
      if (!res.ok) {
        setLoginError(json.error || "Login failed.");
        return;
      }
      setAuthenticated(true);
      setUsername(json.username);
      setLoginPass("");
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#F5EFE7] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#FFFDF9] border border-[#EAE1D7] p-8 shadow-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto h-11 w-11 flex items-center justify-center bg-[#1A1A1A] text-[#C8A96B]">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-2xl text-[#1A1A1A]">
              Vaishakhi Boutique Admin
            </h1>
            <p className="text-xs text-[#77716D]">
              Sign in to manage appointments, gallery uploads, collections, and reviews.
            </p>
          </div>

          {loginError && (
            <div className="bg-[#B76E79]/10 border border-[#B76E79]/40 p-3 text-xs text-[#1A1A1A]">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="adm-user" className="block text-xs uppercase tracking-[0.12em] mb-1.5">
                Username
              </label>
              <input
                id="adm-user"
                type="text"
                required
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label htmlFor="adm-pass" className="block text-xs uppercase tracking-[0.12em] mb-1.5">
                Password
              </label>
              <input
                id="adm-pass"
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] py-3 text-xs tracking-[0.16em] uppercase font-medium transition-colors flex items-center justify-center gap-2"
            >
              {loginLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In
            </button>
          </form>

          <div className="text-center pt-2 border-t border-[#F5EFE7]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#77716D] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: Array<{ key: TabKey; label: string; icon: React.ElementType }> = [
    { key: "appointments", label: `Appointments (${data?.appointments.length ?? 0})`, icon: Calendar },
    { key: "enquiries", label: `Enquiries (${data?.enquiries.length ?? 0})`, icon: MessageSquare },
    { key: "gallery", label: `Gallery (${data?.gallery.length ?? 0})`, icon: ImageIcon },
    { key: "collections", label: `Collections (${data?.collections.length ?? 0})`, icon: Layers },
    { key: "services", label: `Services (${data?.services.length ?? 0})`, icon: Scissors },
    { key: "testimonials", label: `Reviews (${data?.testimonials.length ?? 0})`, icon: Star },
    { key: "google", label: "Google Places", icon: MapPin },
    { key: "settings", label: "Business Info", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE7]/60 text-[#1A1A1A]">
      <header className="bg-[#1A1A1A] text-[#FFFDF9] border-b border-[#C8A96B]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="font-serif text-xl tracking-[0.12em]">VAISHAKHI ADMIN</span>
            <span className="hidden sm:inline text-xs text-[#C8A96B]">
              Signed in as {username}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs text-[#EAE1D7] hover:text-[#C8A96B] transition-colors"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-[#FFFDF9]/25 px-3 py-1.5 text-xs hover:border-[#C8A96B] transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-[#1A1A1A] text-[#FFFDF9] border border-[#C8A96B] px-4 py-3 text-xs flex items-center gap-2 shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#C8A96B]" />
          {toast}
        </div>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setActiveTab(t.key)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs tracking-[0.12em] uppercase border transition-colors ${
                  active
                    ? "bg-[#1A1A1A] text-[#FFFDF9] border-[#1A1A1A]"
                    : "bg-[#FFFDF9] text-[#1A1A1A] border-[#EAE1D7] hover:border-[#C8A96B]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#C8A96B]" />
                {t.label}
              </button>
            );
          })}
        </div>

        {loadingData && !data ? (
          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-12 text-center text-sm text-[#77716D]">
            Loading boutique dashboard...
          </div>
        ) : (
          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6">
            {/* APPOINTMENTS */}
            {activeTab === "appointments" && data && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl">Appointment Requests</h2>
                {data.appointments.length === 0 ? (
                  <p className="text-sm text-[#77716D]">No appointment requests yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-[#EAE1D7] text-[#77716D] uppercase tracking-wider">
                          <th className="py-3 pr-4">Customer</th>
                          <th className="py-3 pr-4">Mobile</th>
                          <th className="py-3 pr-4">Service</th>
                          <th className="py-3 pr-4">Date &amp; Time</th>
                          <th className="py-3 pr-4">Notes</th>
                          <th className="py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F5EFE7]">
                        {data.appointments.map((a) => (
                          <tr key={a.id}>
                            <td className="py-3 pr-4 font-medium">{a.customer_name}</td>
                            <td className="py-3 pr-4">{a.mobile}</td>
                            <td className="py-3 pr-4">{a.service}</td>
                            <td className="py-3 pr-4">
                              {a.preferred_date} at {a.preferred_time}
                            </td>
                            <td className="py-3 pr-4 max-w-xs truncate text-[#77716D]">
                              {a.requirements || "—"}
                            </td>
                            <td className="py-3">
                              <select
                                value={a.status}
                                onChange={async (e) => {
                                  await fetch("/api/admin/overview", {
                                    method: "PATCH",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({
                                      type: "appointment_status",
                                      id: a.id,
                                      status: e.target.value,
                                    }),
                                  });
                                  showToast("Appointment status updated.");
                                  loadOverview();
                                }}
                                className="border border-[#EAE1D7] px-2 py-1 bg-[#FFFDF9]"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ENQUIRIES */}
            {activeTab === "enquiries" && data && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl">Customer Enquiries</h2>
                {data.enquiries.length === 0 ? (
                  <p className="text-sm text-[#77716D]">No enquiries yet.</p>
                ) : (
                  <div className="space-y-3">
                    {data.enquiries.map((q) => (
                      <div
                        key={q.id}
                        className="border border-[#EAE1D7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium">
                            {q.customer_name} • {q.mobile}{" "}
                            {q.email ? `• ${q.email}` : ""}
                          </p>
                          <p className="text-xs text-[#B76E79] font-medium">{q.subject}</p>
                          <p className="text-xs text-[#77716D]">{q.message}</p>
                        </div>
                        <select
                          value={q.status}
                          onChange={async (e) => {
                            await fetch("/api/admin/overview", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                type: "enquiry_status",
                                id: q.id,
                                status: e.target.value,
                              }),
                            });
                            showToast("Enquiry status updated.");
                            loadOverview();
                          }}
                          className="border border-[#EAE1D7] px-2.5 py-1.5 text-xs bg-[#FFFDF9]"
                        >
                          <option value="new">New</option>
                          <option value="replied">Replied</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* GALLERY */}
            {activeTab === "gallery" && data && (
              <div className="space-y-8">
                <AdminMediaUploader onComplete={loadOverview} />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {data.gallery.map((g) => (
                    <div key={g.id} className="border border-[#EAE1D7] p-3.5 space-y-2.5">
                      {g.media_type === "video" ? (
                        <video
                          src={g.image_url}
                          controls
                          preload="metadata"
                          className="w-full aspect-[3/4] object-cover bg-[#1A1A1A]"
                        />
                      ) : (
                        <img
                          src={g.image_url}
                          alt={g.title}
                          className="w-full aspect-[3/4] object-cover bg-[#F5EFE7]"
                        />
                      )}
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-[#C8A96B]">
                              {g.category} • {g.media_type || "image"} • {g.approval_status}
                            </p>
                            <p className="text-sm font-medium">{g.title}</p>
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(`/api/admin/gallery?id=${g.id}`, { method: "DELETE" });
                              showToast("Gallery item removed.");
                              loadOverview();
                            }}
                            className="text-[#B76E79] hover:text-[#1A1A1A] p-1"
                            aria-label={`Delete ${g.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-[11px] text-[#77716D]">
                          Order: {g.display_order} • Source: {g.source_website} • By {g.photographer}
                        </p>
                        <p className="text-[10px] text-[#77716D]/80">
                          License: {g.license_info}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1 border-t border-[#F5EFE7]">
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch("/api/admin/gallery", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: g.id,
                                is_featured: g.is_featured ? 0 : 1,
                              }),
                            });
                            showToast("Featured status updated.");
                            loadOverview();
                          }}
                          className={`px-2.5 py-1 text-[11px] border ${
                            g.is_featured
                              ? "border-[#C8A96B] bg-[#F5EFE7] text-[#1A1A1A]"
                              : "border-[#EAE1D7] text-[#77716D]"
                          }`}
                        >
                          {g.is_featured ? "Featured" : "Set Featured"}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch("/api/admin/gallery", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: g.id,
                                is_published: g.is_published ? 0 : 1,
                              }),
                            });
                            showToast("Visibility updated.");
                            loadOverview();
                          }}
                          className="px-2.5 py-1 text-[11px] border border-[#EAE1D7] text-[#1A1A1A]"
                        >
                          {g.is_published ? "Published" : "Unpublished"}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch("/api/admin/gallery", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: g.id,
                                display_order: Math.max(0, (g.display_order || 0) - 1),
                              }),
                            });
                            showToast("Moved up in order.");
                            loadOverview();
                          }}
                          className="px-2 py-1 text-[11px] border border-[#EAE1D7]"
                        >
                          Order -
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch("/api/admin/gallery", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: g.id,
                                display_order: (g.display_order || 0) + 1,
                              }),
                            });
                            showToast("Moved down in order.");
                            loadOverview();
                          }}
                          className="px-2 py-1 text-[11px] border border-[#EAE1D7]"
                        >
                          Order +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* COLLECTIONS */}
            {activeTab === "collections" && data && (
              <div className="space-y-6">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch("/api/admin/collections", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        title: colTitle,
                        category: colCategory || colTitle,
                        description: colDesc,
                        image_url: colImg,
                        highlights: ["Custom fitting available", "WhatsApp enquiry support"],
                      }),
                    });
                    if (res.ok) {
                      setColTitle("");
                      setColCategory("");
                      setColDesc("");
                      showToast("Collection created.");
                      loadOverview();
                    }
                  }}
                  className="border border-[#EAE1D7] bg-[#F5EFE7]/40 p-5 space-y-3"
                >
                  <h2 className="font-serif text-xl">Add Collection</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Collection Title *"
                      value={colTitle}
                      onChange={(e) => setColTitle(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Category Label"
                      value={colCategory}
                      onChange={(e) => setColCategory(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={colImg}
                      onChange={(e) => setColImg(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Collection description *"
                    value={colDesc}
                    onChange={(e) => setColDesc(e.target.value)}
                    className="w-full border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-[#1A1A1A] text-[#FFFDF9] px-5 py-2 text-xs uppercase tracking-wider"
                  >
                    Create Collection
                  </button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.collections.map((c) => (
                    <div
                      key={c.id}
                      className="border border-[#EAE1D7] p-4 flex items-start justify-between gap-3"
                    >
                      <div>
                        <p className="text-[10px] uppercase text-[#C8A96B]">{c.category}</p>
                        <p className="font-serif text-lg">{c.title}</p>
                        <p className="text-xs text-[#77716D] mt-1">{c.description}</p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await fetch(`/api/admin/collections?id=${c.id}`, { method: "DELETE" });
                          showToast("Collection deleted.");
                          loadOverview();
                        }}
                        className="text-[#B76E79] p-1"
                        aria-label={`Delete ${c.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SERVICES */}
            {activeTab === "services" && data && (
              <div className="space-y-6">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch("/api/admin/services", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        category: srvCat,
                        title: srvTitle,
                        description: srvDesc,
                        badge: srvBadge,
                      }),
                    });
                    if (res.ok) {
                      setSrvTitle("");
                      setSrvDesc("");
                      setSrvBadge("");
                      showToast("Service added.");
                      loadOverview();
                    }
                  }}
                  className="border border-[#EAE1D7] bg-[#F5EFE7]/40 p-5 space-y-3"
                >
                  <h2 className="font-serif text-xl">Add Boutique Service</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <select
                      value={srvCat}
                      onChange={(e) =>
                        setSrvCat(e.target.value as "stitching" | "maggam" | "materials")
                      }
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    >
                      <option value="stitching">Stitching &amp; Designing</option>
                      <option value="maggam">Maggam &amp; Embroidery</option>
                      <option value="materials">Materials &amp; Care</option>
                    </select>
                    <input
                      type="text"
                      required
                      placeholder="Service Title *"
                      value={srvTitle}
                      onChange={(e) => setSrvTitle(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Badge (optional)"
                      value={srvBadge}
                      onChange={(e) => setSrvBadge(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Service description *"
                    value={srvDesc}
                    onChange={(e) => setSrvDesc(e.target.value)}
                    className="w-full border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                  />
                  <button
                    type="submit"
                    className="bg-[#1A1A1A] text-[#FFFDF9] px-5 py-2 text-xs uppercase tracking-wider"
                  >
                    Add Service
                  </button>
                </form>

                <div className="space-y-2">
                  {data.services.map((s) => (
                    <div
                      key={s.id}
                      className="border border-[#EAE1D7] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#C8A96B]">
                          {s.category}
                        </span>
                        <p className="font-medium text-sm">{s.title}</p>
                        <p className="text-xs text-[#77716D]">{s.description}</p>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch("/api/admin/services", {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                id: s.id,
                                is_active: s.is_active ? 0 : 1,
                              }),
                            });
                            showToast("Service visibility updated.");
                            loadOverview();
                          }}
                          className={`px-3 py-1 text-xs border ${
                            s.is_active
                              ? "border-[#C8A96B] text-[#1A1A1A]"
                              : "border-[#EAE1D7] text-[#77716D]"
                          }`}
                        >
                          {s.is_active ? "Active" : "Hidden"}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await fetch(`/api/admin/services?id=${s.id}`, { method: "DELETE" });
                            showToast("Service removed.");
                            loadOverview();
                          }}
                          className="text-[#B76E79] p-1"
                          aria-label={`Remove ${s.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TESTIMONIALS */}
            {activeTab === "testimonials" && data && (
              <div className="space-y-6">
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const res = await fetch("/api/admin/testimonials", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        customer_name: revName,
                        location: revLocation,
                        service: revService,
                        rating: revRating,
                        quote: revQuote,
                        is_verified: revVerified,
                      }),
                    });
                    if (res.ok) {
                      setRevName("");
                      setRevService("");
                      setRevQuote("");
                      showToast("Genuine testimonial saved.");
                      loadOverview();
                    }
                  }}
                  className="border border-[#EAE1D7] bg-[#F5EFE7]/40 p-5 space-y-3"
                >
                  <h2 className="font-serif text-xl">Add Verified Customer Review</h2>
                  <p className="text-xs text-[#77716D]">
                    Only add genuine customer reviews verified by Vaishakhi Boutique.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Customer Name *"
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Location"
                      value={revLocation}
                      onChange={(e) => setRevLocation(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Service (e.g. Bridal Blouse)"
                      value={revService}
                      onChange={(e) => setRevService(e.target.value)}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    />
                    <select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      className="border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                    >
                      <option value={5}>5 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={3}>3 Stars</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Genuine customer quote *"
                    value={revQuote}
                    onChange={(e) => setRevQuote(e.target.value)}
                    className="w-full border border-[#EAE1D7] bg-[#FFFDF9] px-3 py-2 text-sm"
                  />
                  <label className="flex items-center gap-2 text-xs">
                    <input
                      type="checkbox"
                      checked={revVerified}
                      onChange={(e) => setRevVerified(e.target.checked)}
                    />
                    Verified by Vaishakhi Boutique (publish on website)
                  </label>
                  <button
                    type="submit"
                    className="bg-[#1A1A1A] text-[#FFFDF9] px-5 py-2 text-xs uppercase tracking-wider"
                  >
                    Save Review
                  </button>
                </form>

                <div className="space-y-3">
                  {data.testimonials.length === 0 ? (
                    <p className="text-sm text-[#77716D]">No testimonials added yet.</p>
                  ) : (
                    data.testimonials.map((t) => (
                      <div
                        key={t.id}
                        className="border border-[#EAE1D7] p-4 flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-medium">
                            {t.customer_name} ({t.rating}/5) — {t.location}
                          </p>
                          <p className="text-xs text-[#77716D] mt-1">&ldquo;{t.quote}&rdquo;</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch("/api/admin/testimonials", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                  id: t.id,
                                  is_verified: !t.is_verified,
                                }),
                              });
                              showToast("Review verification updated.");
                              loadOverview();
                            }}
                            className="border border-[#EAE1D7] px-2.5 py-1 text-xs"
                          >
                            {t.is_verified ? "Verified" : "Unverified"}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await fetch(`/api/admin/testimonials?id=${t.id}`, {
                                method: "DELETE",
                              });
                              showToast("Review deleted.");
                              loadOverview();
                            }}
                            className="text-[#B76E79] p-1"
                            aria-label="Delete review"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* GOOGLE PLACES API (NEW) */}
            {activeTab === "google" && (
              <div className="space-y-6 max-w-3xl">
                <div>
                  <h2 className="font-serif text-2xl">Google Places API (New) Integration</h2>
                  <p className="text-xs text-[#77716D] mt-1">
                    Connect your verified Vaishakhi Boutique Google Maps listing to sync live
                    Google ratings, up to 5 Google reviews, and verified business photographs.
                  </p>
                </div>

                <div className="border border-[#EAE1D7] bg-[#F5EFE7]/50 p-5 space-y-2 text-xs">
                  <p>
                    <strong>GOOGLE_MAPS_API_KEY:</strong>{" "}
                    {googleStatus?.hasApiKey ? (
                      <span className="text-[#1A1A1A] font-medium">Configured (server-side)</span>
                    ) : (
                      <span className="text-[#B76E79] font-medium">
                        Missing — add GOOGLE_MAPS_API_KEY to .env.local
                      </span>
                    )}
                  </p>
                  <p>
                    <strong>GOOGLE_PLACE_ID:</strong>{" "}
                    {googleStatus?.hasPlaceId ? (
                      <span className="font-mono text-[#1A1A1A]">{googleStatus.placeId}</span>
                    ) : (
                      <span className="text-[#B76E79] font-medium">
                        Not configured — enter your verified Place ID below
                      </span>
                    )}
                  </p>
                  {googleStatus?.cache?.last_synced_at && (
                    <p>
                      <strong>Last Synced:</strong>{" "}
                      {new Date(googleStatus.cache.last_synced_at).toLocaleString()}
                    </p>
                  )}
                  {googleStatus?.cache?.last_error && (
                    <p className="text-[#B76E79]">
                      <strong>Last Error:</strong> {googleStatus.cache.last_error}
                    </p>
                  )}
                </div>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    setGoogleRefreshing(true);
                    try {
                      const res = await fetch("/api/admin/google", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ place_id: placeIdInput, refresh: true }),
                      });
                      const json = (await res.json()) as GoogleStatusPayload;
                      setGoogleStatus(json);
                      showToast(
                        json.cache?.last_error
                          ? `Sync error: ${json.cache.last_error}`
                          : "Google Places data refreshed."
                      );
                    } finally {
                      setGoogleRefreshing(false);
                    }
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-xs uppercase tracking-wider mb-1.5">
                      Verified Google Place ID
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. ChIJ..."
                      value={placeIdInput}
                      onChange={(e) => setPlaceIdInput(e.target.value)}
                      className="w-full border border-[#EAE1D7] px-3.5 py-2.5 text-sm font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={googleRefreshing}
                    className="inline-flex items-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-5 py-2.5 text-xs uppercase tracking-wider font-medium"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${googleRefreshing ? "animate-spin" : ""}`} />
                    {googleRefreshing ? "Refreshing..." : "Save Place ID & Refresh Google Data"}
                  </button>
                </form>

                {googleStatus?.cache && (
                  <div className="border border-[#EAE1D7] p-5 space-y-3">
                    <h3 className="font-serif text-lg">Synced Google Listing Preview</h3>
                    <p className="text-xs text-[#77716D]">
                      <strong>Name:</strong> {googleStatus.cache.business_name || "—"} •{" "}
                      <strong>Rating:</strong> {googleStatus.cache.rating ?? "—"} (
                      {googleStatus.cache.user_rating_count ?? 0} ratings) •{" "}
                      <strong>Reviews Synced:</strong> {googleStatus.cache.reviews.length} •{" "}
                      <strong>Photos Synced:</strong> {googleStatus.cache.photos.length}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* SETTINGS */}
            {activeTab === "settings" && settingsForm && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const res = await fetch("/api/admin/overview", {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      type: "business_settings",
                      settings: settingsForm,
                    }),
                  });
                  if (res.ok) {
                    showToast("Business information updated.");
                    loadOverview();
                  }
                }}
                className="space-y-4 max-w-2xl"
              >
                <h2 className="font-serif text-2xl">Boutique Hours &amp; Information</h2>
                {(
                  [
                    ["business_name", "Business Name"],
                    ["tagline", "Tagline"],
                    ["brand_promise", "Brand Promise"],
                    ["announcement", "Announcement Banner"],
                    ["phone", "Phone Number"],
                    ["whatsapp", "WhatsApp Number (with country code, no +)"],
                    ["address", "Boutique Address"],
                    ["working_hours", "Working Hours"],
                    ["closing_note", "Closing Hours Note"],
                    ["hero_headline", "Homepage Hero Headline"],
                    ["hero_description", "Homepage Hero Description"],
                    ["seo_title", "SEO Meta Title"],
                    ["seo_description", "SEO Meta Description"],
                  ] as Array<[keyof BusinessSettingsMap, string]>
                ).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-xs uppercase tracking-wider mb-1">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={settingsForm[key]}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, [key]: e.target.value })
                      }
                      className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  className="bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-6 py-2.5 text-xs uppercase tracking-wider font-medium"
                >
                  Save Business Settings
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
