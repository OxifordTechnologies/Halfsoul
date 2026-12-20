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
        </div>
      </main>
      <Footer />
    </div>
  );
}
