"use client";

import React, { useState } from "react";
import { Trash2, RefreshCw, CheckCircle2 } from "lucide-react";
import type {
  AppointmentItem,
  BusinessSettingsMap,
  CollectionItem,
  EnquiryItem,
  ServiceItem,
} from "@/lib/db";
import type { GooglePlacesStatus } from "@/lib/google-places";

interface AdminSectionManagerProps {
  section: "collections" | "services" | "enquiries" | "appointments" | "settings";
  initialCollections?: CollectionItem[];
  initialServices?: ServiceItem[];
  initialEnquiries?: EnquiryItem[];
  initialAppointments?: AppointmentItem[];
  initialSettings?: BusinessSettingsMap;
  initialGoogleStatus?: GooglePlacesStatus;
}

export default function AdminSectionManager({
  section,
  initialCollections = [],
  initialServices = [],
  initialEnquiries = [],
  initialAppointments = [],
  initialSettings,
  initialGoogleStatus,
}: AdminSectionManagerProps) {
  const [collections, setCollections] = useState(initialCollections);
  const [services, setServices] = useState(initialServices);
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [settings, setSettings] = useState<BusinessSettingsMap | undefined>(initialSettings);
  const [googleStatus, setGoogleStatus] = useState(initialGoogleStatus);
  const [placeIdInput, setPlaceIdInput] = useState(initialGoogleStatus?.placeId || "");
  const [refreshingGoogle, setRefreshingGoogle] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Collection form
  const [colTitle, setColTitle] = useState("");
  const [colCat, setColCat] = useState("");
  const [colDesc, setColDesc] = useState("");
  const [colImg, setColImg] = useState("/images/about-atelier.jpg");

  // Service form
  const [srvCat, setSrvCat] = useState<"stitching" | "maggam" | "materials">("stitching");
  const [srvTitle, setSrvTitle] = useState("");
  const [srvDesc, setSrvDesc] = useState("");
  const [srvBadge, setSrvBadge] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const reloadOverview = async () => {
    const res = await fetch("/api/admin/overview");
    if (!res.ok) return;
    const json = await res.json();
    setCollections(json.collections || []);
    setServices(json.services || []);
    setEnquiries(json.enquiries || []);
    setAppointments(json.appointments || []);
    setSettings(json.settings);
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-[#1A1A1A] text-[#FFFDF9] border border-[#C8A96B] px-4 py-3 text-xs flex items-center gap-2 shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#C8A96B]" />
          {toast}
        </div>
      )}

      {section === "collections" && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch("/api/admin/collections", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  title: colTitle,
                  category: colCat || colTitle,
                  description: colDesc,
                  image_url: colImg,
                  highlights: ["Custom fitting available", "WhatsApp enquiry support"],
                }),
              });
              if (res.ok) {
                setColTitle("");
                setColCat("");
                setColDesc("");
                showToast("Collection created.");
                reloadOverview();
              }
            }}
            className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4"
          >
            <h2 className="font-serif text-xl">Create Collection</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Collection Title *"
                value={colTitle}
                onChange={(e) => setColTitle(e.target.value)}
                className="border border-[#EAE1D7] px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Category (matches Gallery category)"
                value={colCat}
                onChange={(e) => setColCat(e.target.value)}
                className="border border-[#EAE1D7] px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Cover Image URL"
                value={colImg}
                onChange={(e) => setColImg(e.target.value)}
                className="border border-[#EAE1D7] px-3 py-2 text-sm"
              />
            </div>
            <textarea
              rows={2}
              required
              placeholder="Collection description *"
              value={colDesc}
              onChange={(e) => setColDesc(e.target.value)}
              className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-5 py-2.5 text-xs uppercase tracking-wider"
            >
              Create Collection
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {collections.map((c) => (
              <div key={c.id} className="bg-[#FFFDF9] border border-[#EAE1D7] p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase text-[#C8A96B]">{c.category}</p>
                    <h3 className="font-serif text-lg">{c.title}</h3>
                    <p className="text-xs text-[#77716D] mt-1">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!window.confirm(`Delete collection "${c.title}"?`)) return;
                      await fetch(`/api/admin/collections?id=${c.id}`, { method: "DELETE" });
                      showToast("Collection deleted.");
                      reloadOverview();
                    }}
                    className="text-[#B76E79] p-1"
                    aria-label={`Delete ${c.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-[#F5EFE7]">
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch("/api/admin/collections", {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          id: c.id,
                          is_published: c.is_published ? 0 : 1,
                        }),
                      });
                      showToast("Collection visibility updated.");
                      reloadOverview();
                    }}
                    className="border border-[#EAE1D7] px-3 py-1 text-xs"
                  >
                    {c.is_published ? "Published" : "Unpublished"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === "services" && (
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
                reloadOverview();
              }
            }}
            className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4"
          >
            <h2 className="font-serif text-xl">Add Boutique Service</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={srvCat}
                onChange={(e) =>
                  setSrvCat(e.target.value as "stitching" | "maggam" | "materials")
                }
                className="border border-[#EAE1D7] px-3 py-2 text-sm"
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
                className="border border-[#EAE1D7] px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Badge (optional)"
                value={srvBadge}
                onChange={(e) => setSrvBadge(e.target.value)}
                className="border border-[#EAE1D7] px-3 py-2 text-sm"
              />
            </div>
            <textarea
              rows={2}
              required
              placeholder="Service description *"
              value={srvDesc}
              onChange={(e) => setSrvDesc(e.target.value)}
              className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-5 py-2.5 text-xs uppercase tracking-wider"
            >
              Add Service
            </button>
          </form>

          <div className="space-y-2.5">
            {services.map((s) => (
              <div
                key={s.id}
                className="bg-[#FFFDF9] border border-[#EAE1D7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#C8A96B]">
                    {s.category}
                  </span>
                  <p className="font-medium text-sm">{s.title}</p>
                  <p className="text-xs text-[#77716D]">{s.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch("/api/admin/services", {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: s.id, is_active: s.is_active ? 0 : 1 }),
                      });
                      showToast("Service visibility updated.");
                      reloadOverview();
                    }}
                    className="border border-[#EAE1D7] px-3 py-1 text-xs"
                  >
                    {s.is_active ? "Visible" : "Hidden"}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!window.confirm(`Remove service "${s.title}"?`)) return;
                      await fetch(`/api/admin/services?id=${s.id}`, { method: "DELETE" });
                      showToast("Service removed.");
                      reloadOverview();
                    }}
                    className="text-[#B76E79] p-1"
                    aria-label={`Delete ${s.title}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === "enquiries" && (
        <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4">
          <h2 className="font-serif text-xl">Customer Enquiries</h2>
          {enquiries.length === 0 ? (
            <p className="text-sm text-[#77716D]">No enquiries submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {enquiries.map((q) => (
                <div
                  key={q.id}
                  className="border border-[#EAE1D7] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      {q.customer_name} • {q.mobile} {q.email ? `• ${q.email}` : ""}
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
                      reloadOverview();
                    }}
                    className="border border-[#EAE1D7] px-3 py-1.5 text-xs bg-[#FFFDF9]"
                  >
                    <option value="new">Pending / New</option>
                    <option value="replied">Replied</option>
                    <option value="closed">Resolved</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {section === "appointments" && (
        <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4">
          <h2 className="font-serif text-xl">Appointment Requests</h2>
          {appointments.length === 0 ? (
            <p className="text-sm text-[#77716D]">No appointment requests yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#EAE1D7] text-[#77716D] uppercase tracking-wider">
                    <th className="py-3 pr-4">Customer</th>
                    <th className="py-3 pr-4">Mobile</th>
                    <th className="py-3 pr-4">Service</th>
                    <th className="py-3 pr-4">Preferred Slot</th>
                    <th className="py-3 pr-4">Notes</th>
                    <th className="py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5EFE7]">
                  {appointments.map((a) => (
                    <tr key={a.id}>
                      <td className="py-3 pr-4 font-medium">{a.customer_name}</td>
                      <td className="py-3 pr-4">{a.mobile}</td>
                      <td className="py-3 pr-4">{a.service}</td>
                      <td className="py-3 pr-4">
                        {a.preferred_date} at {a.preferred_time}
                      </td>
                      <td className="py-3 pr-4 text-[#77716D]">{a.requirements || "—"}</td>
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
                            reloadOverview();
                          }}
                          className="border border-[#EAE1D7] px-2.5 py-1 bg-[#FFFDF9]"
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

      {section === "settings" && settings && (
        <div className="space-y-8">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await fetch("/api/admin/overview", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ type: "business_settings", settings }),
              });
              if (res.ok) {
                showToast("Website settings saved.");
              }
            }}
            className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4 max-w-3xl"
          >
            <h2 className="font-serif text-xl">Boutique Contact, Content &amp; SEO Settings</h2>
            {(
              [
                ["business_name", "Business Name"],
                ["phone", "Phone Number"],
                ["whatsapp", "WhatsApp Number (with country code, no +)"],
                ["address", "Boutique Address"],
                ["working_hours", "Business Hours"],
                ["closing_note", "Closing Note"],
                ["announcement", "Top Announcement Banner"],
                ["hero_headline", "Homepage Hero Headline"],
                ["hero_description", "Homepage Hero Description"],
                ["seo_title", "SEO Meta Title"],
                ["seo_description", "SEO Meta Description"],
              ] as Array<[keyof BusinessSettingsMap, string]>
            ).map(([key, label]) => (
              <div key={key}>
                <label className="block text-xs uppercase tracking-wider mb-1">{label}</label>
                <input
                  type="text"
                  value={settings[key]}
                  onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
                />
              </div>
            ))}
            <button
              type="submit"
              className="bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-6 py-2.5 text-xs uppercase tracking-wider font-medium"
            >
              Save Settings
            </button>
          </form>

          <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-6 space-y-4 max-w-3xl">
            <h2 className="font-serif text-xl">Google Places API (New) Configuration</h2>
            <p className="text-xs text-[#77716D]">
              API Key: {googleStatus?.hasApiKey ? "Configured (server-side)" : "Missing"} • Place
              ID: <span className="font-mono">{googleStatus?.placeId || "Not set"}</span> • Last
              Synced:{" "}
              {googleStatus?.cache?.last_synced_at
                ? new Date(googleStatus.cache.last_synced_at).toLocaleString()
                : "Never"}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                value={placeIdInput}
                onChange={(e) => setPlaceIdInput(e.target.value)}
                placeholder="Google Place ID"
                className="flex-1 border border-[#EAE1D7] px-3 py-2 text-sm font-mono"
              />
              <button
                type="button"
                disabled={refreshingGoogle}
                onClick={async () => {
                  setRefreshingGoogle(true);
                  try {
                    const res = await fetch("/api/admin/google", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ place_id: placeIdInput, refresh: true }),
                    });
                    if (res.ok) {
                      setGoogleStatus(await res.json());
                      showToast("Google Places data refreshed.");
                    }
                  } finally {
                    setRefreshingGoogle(false);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-[#FFFDF9] px-5 py-2 text-xs uppercase tracking-wider"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${refreshingGoogle ? "animate-spin" : ""}`} />
                Refresh Google Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
