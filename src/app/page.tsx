import React from "react";
import { connection } from "next/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeClient from "@/components/HomeClient";
import { SAMPLE_PROJECTS, SAMPLE_SERVICES } from "@/lib/sample-data";
import { getPublishedTestimonials } from "@/lib/testimonials";

export default async function HomePage() {
  await connection();
  const { testimonials, unavailable: testimonialsUnavailable } =
    await getPublishedTestimonials(5);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <HomeClient
        projects={SAMPLE_PROJECTS}
        services={SAMPLE_SERVICES}
        testimonials={testimonials}
        testimonialsUnavailable={testimonialsUnavailable}
      />
      <Footer />
    </div>
  );
}
