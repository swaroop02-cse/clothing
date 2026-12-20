"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, Loader2, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid administrator credentials.");
        return;
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to reach authentication server.");
    } finally {
      setLoading(false);
    }
  };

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
            Sign in with your administrator email or username and password.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="bg-[#B76E79]/10 border border-[#B76E79]/40 p-3 text-xs text-[#1A1A1A]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="login-id"
              className="block text-xs uppercase tracking-[0.12em] mb-1.5"
            >
              Email or Username
            </label>
            <input
              id="login-id"
              type="text"
              required
              autoComplete="username"
              placeholder="admin@vaishakhiboutique.com"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="login-pass"
              className="block text-xs uppercase tracking-[0.12em] mb-1.5"
            >
              Password
            </label>
            <input
              id="login-pass"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#EAE1D7] focus:border-[#C8A96B] focus:outline-none px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1A1A1A] text-[#FFFDF9] hover:bg-[#B76E79] py-3 text-xs tracking-[0.16em] uppercase font-medium transition-colors flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Sign In to Dashboard
          </button>
        </form>

        <div className="text-center pt-2 border-t border-[#F5EFE7]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-[#77716D] hover:text-[#1A1A1A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Vaishakhi Boutique
          </Link>
        </div>
      </div>
    </div>
  );
}
