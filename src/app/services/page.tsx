import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesExperience from "@/components/ServicesExperience";
import { SAMPLE_SERVICES } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore HALF SOUL INTERIORS services—residential, commercial, space planning, lighting, and custom interior solutions.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-28">
        <ServicesExperience services={SAMPLE_SERVICES} />
      </main>
      <Footer />
    </div>
  );
}
