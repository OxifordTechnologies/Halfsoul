import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 bg-[#F6F3EE]">
        <div className="mx-auto max-w-3xl px-6 space-y-6">
          <h1 className="text-3xl font-semibold text-[#262626]">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-[#262626]/80">
            HALF SOUL INTERIORS respects your privacy. Information submitted
            through our project enquiry form—including your name, contact
            details, project brief, and optional reference images—is used solely
            to evaluate and respond to your design enquiry.
          </p>
          <p className="text-sm leading-relaxed text-[#262626]/80">
            Reviews submitted through this website include your display name,
            review text, and any optional project or location details. When you
            submit a review, you agree that this information will be stored and
            published publicly immediately. To request a correction or removal,
            contact us at{" "}
            <a
              href="mailto:halfsoul.interiors@gmail.com"
              className="font-medium text-[#734E39] underline underline-offset-4"
            >
              halfsoul.interiors@gmail.com
            </a>
            .
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
