"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutGrid,
  List,
  Search,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  X,
  Upload,
} from "lucide-react";
import { GALLERY_CATEGORIES } from "@/lib/constants";
import type { GalleryItem } from "@/lib/db";

interface AdminGalleryManagerProps {
  initialItems: GalleryItem[];
}

function formatBytes(bytes: number): string {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function AdminGalleryManager({ initialItems }: AdminGalleryManagerProps) {
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const refreshItems = async () => {
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const json = await res.json();
      setItems(json.gallery || []);
    }
  };

  const categories = Array.from(
    new Set([
      ...GALLERY_CATEGORIES,
      ...items.map((i) => i.category),
    ])
  );

  const filtered = items.filter((item) => {
    const matchesCat = categoryFilter === "All" || item.category === categoryFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.caption.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Delete ${selectedIds.size} selected media item(s) permanently?`)) {
      return;
    }
    await Promise.all(
      Array.from(selectedIds).map((id) =>
        fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" })
      )
    );
    setSelectedIds(new Set());
    showToast("Selected items deleted.");
    await refreshItems();
  };

  const handleDeleteSingle = async (item: GalleryItem) => {
    if (!window.confirm(`Delete "${item.title}" permanently?`)) return;
    await fetch(`/api/admin/gallery?id=${item.id}`, { method: "DELETE" });
    showToast("Media item deleted.");
    await refreshItems();
  };

  const handleTogglePublish = async (item: GalleryItem) => {
    await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, is_published: item.is_published ? 0 : 1 }),
    });
    showToast(item.is_published ? "Unpublished from public site." : "Published to public site.");
    await refreshItems();
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing.id,
        title: editing.title,
        category: editing.category,
        caption: editing.caption,
        alt_text: editing.alt_text,
        display_order: Number(editing.display_order || 0),
        is_featured: editing.is_featured ? 1 : 0,
        is_published: editing.is_published ? 1 : 0,
      }),
    });
    setEditing(null);
    showToast("Media details updated.");
    await refreshItems();
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-[#1A1A1A] text-[#FFFDF9] border border-[#C8A96B] px-4 py-3 text-xs flex items-center gap-2 shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#C8A96B]" />
          {toast}
        </div>
      )}

      {/* Toolbar */}
      <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="h-4 w-4 text-[#77716D] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search title, description, category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-[#EAE1D7] pl-9 pr-3 py-2 text-xs bg-[#FFFDF9]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-[#EAE1D7] px-3 py-2 text-xs bg-[#FFFDF9]"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedIds.size > 0 && (
            <button
              type="button"
              onClick={handleBulkDelete}
              className="inline-flex items-center gap-1.5 bg-[#B76E79] text-[#FFFDF9] px-3 py-2 text-xs uppercase tracking-wider"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Selected ({selectedIds.size})
            </button>
          )}

          <div className="inline-flex border border-[#EAE1D7]">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`p-2 ${viewMode === "grid" ? "bg-[#1A1A1A] text-[#FFFDF9]" : "text-[#77716D]"}`}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`p-2 ${viewMode === "list" ? "bg-[#1A1A1A] text-[#FFFDF9]" : "text-[#77716D]"}`}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          <Link
            href="/admin/upload"
            className="inline-flex items-center gap-1.5 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-4 py-2 text-xs uppercase tracking-wider"
          >
            <Upload className="h-3.5 w-3.5 text-[#C8A96B]" />
            Upload New
          </Link>
        </div>
      </div>

      {/* Grid or List */}
      {filtered.length === 0 ? (
        <div className="bg-[#FFFDF9] border border-[#EAE1D7] p-12 text-center text-sm text-[#77716D]">
          No gallery media matches your filter.
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFDF9] border border-[#EAE1D7] p-3.5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(item.id)}
                    onChange={() => toggleSelect(item.id)}
                    aria-label={`Select ${item.title}`}
                    className="absolute top-2.5 left-2.5 z-10 h-4 w-4"
                  />
                  {item.media_type === "video" ? (
                    <video
                      src={item.image_url}
                      controls
                      preload="metadata"
                      className="w-full aspect-[3/4] object-cover bg-[#1A1A1A]"
                    />
                  ) : (
                    <img
                      src={item.image_url}
                      alt={item.alt_text || item.title}
                      className="w-full aspect-[3/4] object-cover bg-[#F5EFE7]"
                    />
                  )}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#C8A96B]">
                    {item.category} • {item.media_type.toUpperCase()} • Order {item.display_order}
                  </p>
                  <h3 className="font-serif text-base text-[#1A1A1A]">{item.title}</h3>
                  <p className="text-[11px] text-[#77716D] mt-0.5 line-clamp-2">
                    {item.caption || "No description"}
                  </p>
                  <p className="text-[10px] text-[#77716D]/80 mt-1">
                    Size: {formatBytes(item.file_size)} • Uploaded: {item.created_at.slice(0, 10)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F5EFE7]">
                <button
                  type="button"
                  onClick={() => handleTogglePublish(item)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] border ${
                    item.is_published
                      ? "border-[#C8A96B] text-[#1A1A1A]"
                      : "border-[#EAE1D7] text-[#77716D]"
                  }`}
                >
                  {item.is_published ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  {item.is_published ? "Published" : "Unpublished"}
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditing(item)}
                    className="border border-[#EAE1D7] hover:border-[#C8A96B] p-1.5 text-[#1A1A1A]"
                    aria-label={`Edit ${item.title}`}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSingle(item)}
                    className="border border-[#EAE1D7] hover:border-[#B76E79] p-1.5 text-[#B76E79]"
                    aria-label={`Delete ${item.title}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[#FFFDF9] border border-[#EAE1D7] overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#EAE1D7] text-[#77716D] uppercase tracking-wider">
                <th className="p-3 w-8">Sel</th>
                <th className="p-3">Preview</th>
                <th className="p-3">Title &amp; Category</th>
                <th className="p-3">Size &amp; Date</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EFE7]">
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(item.id)}
                      onChange={() => toggleSelect(item.id)}
                    />
                  </td>
                  <td className="p-3">
                    {item.media_type === "video" ? (
                      <video src={item.image_url} className="h-12 w-12 object-cover bg-[#1A1A1A]" />
                    ) : (
                      <img src={item.image_url} alt={item.title} className="h-12 w-12 object-cover" />
                    )}
                  </td>
                  <td className="p-3">
                    <p className="font-medium">{item.title}</p>
                    <p className="text-[11px] text-[#77716D]">
                      {item.category} • Order {item.display_order}
                    </p>
                  </td>
                  <td className="p-3 text-[#77716D]">
                    {formatBytes(item.file_size)}
                    <span className="block text-[10px]">{item.created_at.slice(0, 10)}</span>
                  </td>
                  <td className="p-3">
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(item)}
                      className="border border-[#EAE1D7] px-2.5 py-1 text-[11px]"
                    >
                      {item.is_published ? "Published" : "Unpublished"}
                    </button>
                  </td>
                  <td className="p-3 space-x-2">
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className="text-[#1A1A1A] underline"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSingle(item)}
                      className="text-[#B76E79] underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1A1A]/75 flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFDF9] border border-[#EAE1D7] max-w-lg w-full p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#F5EFE7] pb-3">
              <h3 className="font-serif text-xl">Edit Media Details</h3>
              <button type="button" onClick={() => setEditing(null)} className="p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs uppercase mb-1">Title</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase mb-1">Category</label>
                <input
                  type="text"
                  required
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase mb-1">Display Order</label>
                <input
                  type="number"
                  value={editing.display_order}
                  onChange={(e) =>
                    setEditing({ ...editing, display_order: Number(e.target.value) })
                  }
                  className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase mb-1">Alt Text</label>
              <input
                type="text"
                value={editing.alt_text || ""}
                onChange={(e) => setEditing({ ...editing, alt_text: e.target.value })}
                className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase mb-1">Description / Caption</label>
              <textarea
                rows={2}
                value={editing.caption}
                onChange={(e) => setEditing({ ...editing, caption: e.target.value })}
                className="w-full border border-[#EAE1D7] px-3 py-2 text-sm"
              />
            </div>
            <div className="flex items-center gap-4 text-xs">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_featured)}
                  onChange={(e) =>
                    setEditing({ ...editing, is_featured: e.target.checked ? 1 : 0 })
                  }
                />
                Featured
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_published)}
                  onChange={(e) =>
                    setEditing({ ...editing, is_published: e.target.checked ? 1 : 0 })
                  }
                />
                Published
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="border border-[#EAE1D7] px-4 py-2 text-xs uppercase"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-[#1A1A1A] text-[#FFFDF9] px-5 py-2 text-xs uppercase"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
