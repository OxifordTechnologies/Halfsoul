import React from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start your interior design project with HALF SOUL INTERIORS. Share your vision and floor plan with our studio.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-24 bg-[#F6F3EE]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#734E39]">
                  Start Your Project
                </p>
                <h1 className="text-4xl font-semibold tracking-tight text-[#262626] sm:text-5xl">
                  Let&apos;s Discuss Your Space.
                </h1>
                <p className="text-base leading-relaxed text-[#262626]/75">
                  Whether you are building a new residence, refining a penthouse,
                  or shaping a commercial atelier, we&apos;d love to hear your
                  story.
                </p>
              </div>

              <div className="space-y-5 border-t border-[#D9C2AD] pt-8 text-sm text-[#262626]/80">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#734E39] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#262626]">Studio</p>
                    <p>Thodupuzha, Kerala</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#734E39] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#262626]">Phone</p>
                    <a
                      href="tel:+919114311411"
                      className="hover:text-[#734E39] transition-colors"
                    >
                      +91 9114 311 411
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#734E39] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#262626]">Email</p>
                    <a
                      href="mailto:halfsoul.interiors@gmail.com"
                      className="hover:text-[#734E39] transition-colors"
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
      </main>
      <Footer />
    </div>
  );
}
