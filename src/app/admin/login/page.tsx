"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Loader2, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#262626] px-6">
      <div className="w-full max-w-md rounded-2xl border border-[#734E39]/40 bg-[#F6F3EE] p-8 lg:p-10 space-y-6 shadow-2xl">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-full bg-[#D9C2AD]">
            <Image
              src="/brand/half soul circle logo.jpeg"
              alt="HALF SOUL"
              fill
              sizes="48px"
              className="object-cover scale-[1.05]"
            />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-[#262626]">
            HALF SOUL Studio Admin
          </h1>
          <p className="text-xs text-[#262626]/65">
            Authorized personnel only
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#D9C2AD] bg-white px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="password"
              className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#D9C2AD] bg-white px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#734E39] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] hover:bg-[#262626] transition-colors disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            <span>{loading ? "Signing In..." : "Sign In"}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
