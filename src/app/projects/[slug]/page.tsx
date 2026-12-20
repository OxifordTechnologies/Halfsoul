import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SAMPLE_PROJECTS } from "@/lib/sample-data";

export async function generateStaticParams() {
  return SAMPLE_PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = SAMPLE_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = SAMPLE_PROJECTS.filter((p) => p.slug !== project.slug).slice(
    0,
    2
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-[#F6F3EE]">
        <section className="relative h-[78svh] min-h-[560px] overflow-hidden bg-[#262626] text-[#F6F3EE]">
          <Image src={project.coverImage} alt={project.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/90 via-[#262626]/15 to-[#262626]/30" />
          <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-[1440px] px-6 pb-12 lg:px-12 lg:pb-16">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D9C2AD]">
              {project.category} · {project.location} · {project.year}
            </p>
            <h1 className="max-w-5xl text-[clamp(3.25rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
              {project.title}
            </h1>
          </div>
        </section>
        <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#734E39] hover:text-[#262626] mb-10"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 mb-16">
            <div className="space-y-6">
              <div>
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#734E39] mb-2">
                  Project Overview
                </h2>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  {project.overview}
                </p>
              </div>
              <div>
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#734E39] mb-2">
                  Design Concept
                </h2>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  {project.designConcept}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#734E39] mb-2">
                  Challenges
                </h2>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  {project.challenges}
                </p>
              </div>
              <div>
                <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#734E39] mb-2">
                  Solutions
                </h2>
                <p className="text-base leading-relaxed text-[#262626]/80">
                  {project.solutions}
                </p>
              </div>
            </div>
          </div>

          {project.images.length > 1 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-20">
              {project.images.slice(1).map((img, i) => (
                <div
                  key={img + i}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#D9D9D9]"
                >
                  <Image
                    src={img}
                    alt={`${project.title} gallery ${i + 2}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <div className="rounded-2xl bg-[#734E39] p-10 text-center text-[#F6F3EE] space-y-5 mb-20">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Inspired by this space?
            </h2>
            <p className="text-sm text-[#D9C2AD] max-w-lg mx-auto">
              Let&apos;s discuss how HALF SOUL INTERIORS can craft a bespoke
              environment tailored to your life.
            </p>
            <Link
              href={`/contact?project=${encodeURIComponent(project.title)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#D9C2AD] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#262626] hover:bg-[#F6F3EE] transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {related.length > 0 && (
            <div className="space-y-8">
              <h2 className="text-2xl font-semibold text-[#262626]">
                Related Projects
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-[#D9C2AD]/60 bg-white/75"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#D9D9D9]">
                      <Image
                        src={rel.coverImage}
                        alt={rel.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#734E39]">
                        {rel.category} &middot; {rel.location}
                      </p>
                      <h3 className="text-lg font-semibold text-[#262626] mt-1">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
