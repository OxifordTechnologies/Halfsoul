import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
        <section className="py-16 lg:py-24 bg-[#F6F3EE]">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="max-w-3xl space-y-4 mb-16">
              <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#734E39]">
                Our Services
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-[#262626] sm:text-5xl">
                Thoughtful Design, End to End.
              </h1>
              <p className="text-base leading-relaxed text-[#262626]/75">
                From initial spatial planning to bespoke joinery and lighting
                calibration, each service is tailored to bring balance and soul
                into your space.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_SERVICES.map((service) => (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#D9C2AD]/60 bg-white/70 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(115,78,57,0.1)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#D9D9D9]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 space-y-4">
                    <div className="space-y-2.5">
                      <h2 className="text-xl font-semibold text-[#262626] group-hover:text-[#734E39] transition-colors">
                        {service.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#262626]/75">
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#734E39] pt-2">
                      <span>View Service Details</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
