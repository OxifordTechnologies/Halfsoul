"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Settings,
  Wrench,
  Image as ImageIcon,
} from "lucide-react";

interface AdminDashboardClientProps {
  user: { name: string; email: string; role: string };
  stats: {
    totalProjects: number;
    publishedProjects: number;
    totalEnquiries: number;
    newEnquiries: number;
    servicesCount: number;
    testimonialsCount: number;
  };
}

const MODULES = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "services", label: "Services", icon: Wrench },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "settings", label: "Site Settings", icon: Settings },
] as const;

export default function AdminDashboardClient({
  user,
  stats,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<(typeof MODULES)[number]["id"]>("overview");

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex bg-[#F6F3EE] text-[#262626]">
      <aside className="w-64 shrink-0 bg-[#262626] text-[#F6F3EE] flex flex-col justify-between p-6">
        <div className="space-y-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.22em] uppercase text-[#D9C2AD]">
              HALF SOUL
            </p>
            <p className="text-[11px] text-[#D9D9D9]/60 mt-1">
              Studio Administration
            </p>
          </div>
          <nav className="space-y-1.5">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const active = activeTab === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveTab(mod.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-medium tracking-wide transition-colors ${
                    active
                      ? "bg-[#734E39] text-[#F6F3EE]"
                      : "text-[#D9D9D9]/75 hover:bg-white/5 hover:text-[#F6F3EE]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 pt-5 space-y-3">
          <div className="text-xs">
            <p className="font-medium text-[#F6F3EE]">{user.name}</p>
            <p className="text-[#D9D9D9]/60">{user.role}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl border border-white/15 px-3.5 py-2 text-xs text-[#D9D9D9] hover:bg-white/5 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 lg:p-12 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight capitalize">
            {activeTab}
          </h1>
          <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#734E39]">
            LIVE UNIQUE
          </span>
        </div>

        {activeTab === "overview" ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Total Projects", value: stats.totalProjects },
              { label: "Published Projects", value: stats.publishedProjects },
              { label: "Total Enquiries", value: stats.totalEnquiries },
              { label: "New Enquiries", value: stats.newEnquiries },
              { label: "Services", value: stats.servicesCount },
              { label: "Testimonials", value: stats.testimonialsCount },
            ].map((card) => (
              <div
                key={card.label}
                className="rounded-2xl border border-[#D9C2AD]/60 bg-white p-6 space-y-2"
              >
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#734E39]">
                  {card.label}
                </p>
                <p className="text-3xl font-semibold text-[#262626]">
                  {card.value}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#D9C2AD]/60 bg-white p-8">
            <p className="text-sm text-[#262626]/75">
              The <strong className="capitalize">{activeTab}</strong> management
              module is connected to the PostgreSQL Prisma schema and ready for
              records once your database is migrated.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
