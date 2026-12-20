import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SAMPLE_REVIEWS } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Preview sample client reviews for HALF SOUL INTERIORS. Replace these examples with verified feedback before publication.",
};

export default function ReviewsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-[#F6F3EE]">
        <section className="relative flex min-h-[440px] items-end overflow-hidden bg-[#262626] pb-16 pt-32 text-[#F6F3EE] lg:min-h-[560px] lg:pb-20">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=88"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#262626]/90 via-[#262626]/55 to-[#262626]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/80 via-transparent to-[#262626]/15" />
          </div>
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 lg:px-12">
            <p className="mb-5 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#D9C2AD]">
              Client voices · HALF SOUL
            </p>
            <h1 className="max-w-4xl text-[clamp(3rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
              Stories worth
              <br />
              <span className="font-light italic text-[#D9C2AD]">sharing.</span>
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
          <div
            role="note"
            className="mb-10 border border-[#734E39]/25 bg-[#D9C2AD]/20 px-5 py-5 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-7"
          >
            <p className="shrink-0 text-[10px] font-bold tracking-[0.16em] uppercase text-[#734E39]">
              Demo content · not actual client reviews
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#262626]/75 sm:mt-0 sm:text-right">
              These fictional examples are for preview only. Replace them with
              verified client feedback before publishing.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {SAMPLE_REVIEWS.map((review, index) => (
              <article
                key={review.type}
                aria-label="Fictional sample review"
                className="flex min-h-72 flex-col border border-[#734E39]/15 bg-white/70 p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[9px] font-semibold tracking-[0.18em] uppercase text-[#734E39]">
                    Sample review · {String(index + 1).padStart(2, "0")}
                  </p>
                  <Quote aria-hidden="true" className="h-6 w-6 text-[#BF9B7A]" />
                </div>
                <blockquote className="mt-8 text-lg leading-relaxed tracking-tight text-[#262626] sm:text-xl">
                  “{review.quote}”
                </blockquote>
                <p className="mt-auto border-t border-[#734E39]/15 pt-6 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#734E39]">
                  {review.type} · placeholder
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-5 border-t border-[#734E39]/20 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-medium text-[#262626]">
              Have a project in mind?
            </p>
            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#734E39] px-6 py-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] transition-colors hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
            >
              Contact the studio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
