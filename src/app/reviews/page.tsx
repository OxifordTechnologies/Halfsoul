import React from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import ReviewsExperience from "@/components/ReviewsExperience";
import { getPublishedTestimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Read client stories and share your experience with HALF SOUL INTERIORS.",
};

export default async function ReviewsPage() {
  await connection();
  const { testimonials, unavailable: testimonialsUnavailable } =
    await getPublishedTestimonials(60);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-[#F6F3EE]">
        <ReviewsExperience
          initialReviews={testimonials}
          testimonialsUnavailable={testimonialsUnavailable}
        />

        <section
          aria-labelledby="reviews-contact-heading"
          className="border-t border-[#734E39]/20 bg-[#F6F3EE] py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div className="space-y-4">
                  <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#734E39]">
                    Start your project
                  </p>
                  <h2
                    id="reviews-contact-heading"
                    className="text-4xl font-semibold tracking-tight text-[#262626] sm:text-5xl"
                  >
                    Let&apos;s Discuss Your Space.
                  </h2>
                  <p className="text-base leading-relaxed text-[#262626]/75">
                    Whether you are building a new residence, refining a
                    penthouse, or shaping a commercial atelier, we&apos;d love
                    to hear your story.
                  </p>
                </div>

                <div className="space-y-5 border-t border-[#D9C2AD] pt-8 text-sm text-[#262626]/80">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                    <div>
                      <p className="font-semibold text-[#262626]">Studio</p>
                      <p>Thodupuzha, Kerala</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                    <div>
                      <p className="font-semibold text-[#262626]">Phone</p>
                      <a
                        href="tel:+919114311411"
                        className="transition-colors hover:text-[#734E39]"
                      >
                        +91 9114 311 411
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#734E39]" />
                    <div>
                      <p className="font-semibold text-[#262626]">Email</p>
                      <a
                        href="mailto:halfsoul.interiors@gmail.com"
                        className="transition-colors hover:text-[#734E39]"
                      >
                        halfsoul.interiors@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
