import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SAMPLE_SERVICES } from "@/lib/sample-data";

export async function generateStaticParams() {
  return SAMPLE_SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SAMPLE_SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-24 bg-[#F6F3EE]">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#734E39] hover:text-[#262626] mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Services</span>
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center mb-16">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#734E39]">
                Service Overview
              </p>
              <h1 className="text-3xl font-semibold tracking-tight text-[#262626] sm:text-5xl">
                {service.title}
              </h1>
              <p className="text-base leading-relaxed text-[#262626]/80">
                {service.description}
              </p>
              <div className="pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#734E39] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] hover:bg-[#262626] transition-colors"
                >
                  <span>Enquire About This Service</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#D9D9D9]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-[#D9C2AD]/60 bg-white/70 p-8 space-y-4">
              <h2 className="text-lg font-semibold text-[#262626]">
                Scope of Work
              </h2>
              <ul className="space-y-3">
                {service.scopeOfWork.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#262626]/80"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#734E39] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D9C2AD]/60 bg-white/70 p-8 space-y-4">
              <h2 className="text-lg font-semibold text-[#262626]">Benefits</h2>
              <ul className="space-y-3">
                {service.benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#262626]/80"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#734E39] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D9C2AD]/60 bg-white/70 p-8 space-y-4">
              <h2 className="text-lg font-semibold text-[#262626]">Process</h2>
              <ol className="space-y-3">
                {service.process.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#262626]/80"
                  >
                    <span className="text-xs font-semibold text-[#734E39] mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
