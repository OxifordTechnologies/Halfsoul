import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  let stats = {
    totalProjects: 0,
    publishedProjects: 0,
    totalEnquiries: 0,
    newEnquiries: 0,
    servicesCount: 0,
    testimonialsCount: 0,
  };

  try {
    const [
      totalProjects,
      publishedProjects,
      totalEnquiries,
      newEnquiries,
      servicesCount,
      testimonialsCount,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { published: true } }),
      prisma.enquiry.count(),
      prisma.enquiry.count({ where: { status: "NEW" } }),
      prisma.service.count(),
      prisma.testimonial.count(),
    ]);
    stats = {
      totalProjects,
      publishedProjects,
      totalEnquiries,
      newEnquiries,
      servicesCount,
      testimonialsCount,
    };
  } catch {
    // Database not yet provisioned
  }

  return <AdminDashboardClient user={session} stats={stats} />;
}
