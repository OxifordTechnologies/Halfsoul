import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeClient from "@/components/HomeClient";
import { SAMPLE_PROJECTS, SAMPLE_SERVICES } from "@/lib/sample-data";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <HomeClient
        projects={SAMPLE_PROJECTS}
        services={SAMPLE_SERVICES}
      />
      <Footer />
    </div>
  );
}
