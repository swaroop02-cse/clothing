"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Upload,
  Image as ImageIcon,
  Layers,
  Scissors,
  MessageSquare,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  User,
} from "lucide-react";

interface AdminShellProps {
  username: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/upload", label: "Upload Media", icon: Upload },
  { href: "/admin/gallery", label: "Gallery Manager", icon: ImageIcon },
  { href: "/admin/collections", label: "Collections", icon: Layers },
  { href: "/admin/services", label: "Services", icon: Scissors },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/appointments", label: "Appointments", icon: Calendar },
  { href: "/admin/settings", label: "Settings & Google", icon: Settings },
];

export default function AdminShell({
  username,
  title,
  subtitle,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F5EFE7]/60 text-[#1A1A1A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col bg-[#1A1A1A] text-[#FFFDF9] border-r border-[#C8A96B]/20 shrink-0">
        <div className="p-6 border-b border-[#EAE1D7]/10">
          <Link href="/admin/dashboard" className="block">
            <span className="font-serif text-xl tracking-[0.14em] text-[#FFFDF9]">
              VAISHAKHI
            </span>
            <span className="block text-[10px] tracking-[0.28em] uppercase text-[#C8A96B] mt-1">
              Admin Studio
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1" aria-label="Admin Sidebar">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-wider uppercase transition-colors ${
                  active
                    ? "bg-[#C8A96B] text-[#1A1A1A] font-semibold"
                    : "text-[#EAE1D7]/80 hover:bg-[#FFFDF9]/10 hover:text-[#FFFDF9]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#EAE1D7]/10 space-y-3">
          <div className="flex items-center gap-2.5 px-2">
            <span className="h-8 w-8 rounded-full bg-[#C8A96B]/20 border border-[#C8A96B]/40 flex items-center justify-center text-[#C8A96B]">
              <User className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium truncate">{username}</p>
              <p className="text-[10px] text-[#EAE1D7]/60 uppercase tracking-wider">
                Administrator
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 border border-[#FFFDF9]/20 hover:border-[#C8A96B] py-2 text-xs uppercase tracking-wider text-[#EAE1D7] transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#1A1A1A]/70 backdrop-blur-sm flex"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-64 bg-[#1A1A1A] text-[#FFFDF9] h-full flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="p-5 border-b border-[#EAE1D7]/10 flex items-center justify-between">
                <span className="font-serif text-lg tracking-[0.14em]">VAISHAKHI</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                  className="p-1 text-[#EAE1D7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="p-4 space-y-1">
                {ADMIN_NAV.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-wider uppercase ${
                        active
                          ? "bg-[#C8A96B] text-[#1A1A1A] font-semibold"
                          : "text-[#EAE1D7]/80 hover:bg-[#FFFDF9]/10"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="p-4 border-t border-[#EAE1D7]/10">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 border border-[#FFFDF9]/20 py-2 text-xs uppercase tracking-wider"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#FFFDF9] border-b border-[#EAE1D7] h-16 px-4 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 border border-[#EAE1D7] text-[#1A1A1A]"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-serif text-lg sm:text-xl text-[#1A1A1A] truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-[11px] text-[#77716D] truncate hidden sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/admin/upload"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase font-medium transition-colors"
            >
              <Upload className="h-3.5 w-3.5 text-[#C8A96B]" />
              Quick Upload
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-[#EAE1D7] hover:border-[#C8A96B] px-3 py-2 text-xs text-[#1A1A1A]"
            >
              <span className="hidden sm:inline">View Site</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#C8A96B]" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
