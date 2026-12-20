import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 bg-[#F6F3EE]">
        <div className="mx-auto max-w-3xl px-6 space-y-6">
          <h1 className="text-3xl font-semibold text-[#262626]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm leading-relaxed text-[#262626]/80">
            All architectural imagery, brand marks, and design concepts
            presented on this website are the intellectual property of HALF SOUL
            INTERIORS. Project timelines, budgets, and deliverables are governed
            by formal studio agreements.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
