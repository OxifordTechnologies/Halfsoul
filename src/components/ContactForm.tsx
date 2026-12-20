"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Upload } from "lucide-react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry. Please check your details.");
      } else {
        setReferenceCode(data.referenceCode);
        form.reset();
        setFileName(null);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (referenceCode) {
    return (
      <div className="rounded-2xl border border-[#734E39]/30 bg-white/80 p-10 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#734E39]" />
        <h2 className="text-2xl font-semibold text-[#262626]">
          Enquiry Received
        </h2>
        <p className="text-sm text-[#262626]/75 max-w-md mx-auto">
          Thank you for reaching out to HALF SOUL INTERIORS. Our studio team will
          review your project brief and respond shortly.
        </p>
        <div className="inline-block rounded-full bg-[#D9C2AD]/40 px-5 py-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#734E39]">
          Reference: {referenceCode}
        </div>
        <div className="pt-4">
          <button
            type="button"
            onClick={() => setReferenceCode(null)}
            className="text-xs font-semibold tracking-[0.14em] uppercase text-[#734E39] underline underline-offset-4"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#D9C2AD]/70 bg-white/80 p-8 lg:p-10 space-y-6 shadow-[0_20px_50px_rgba(38,38,38,0.04)]"
    >
      {/* Honeypot for spam protection */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="location"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Location *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            placeholder="City, State"
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="projectType"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Project Type *
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          >
            <option value="">Select project type</option>
            <option value="Residential Interior Design">Residential Interior Design</option>
            <option value="Commercial Interior Design">Commercial Interior Design</option>
            <option value="Space Planning">Space Planning</option>
            <option value="Furniture & Material Selection">Furniture &amp; Material Selection</option>
            <option value="Lighting Design">Lighting Design</option>
            <option value="Custom Interior Solutions">Custom Interior Solutions</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="propertyType"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Property Type *
          </label>
          <select
            id="propertyType"
            name="propertyType"
            required
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          >
            <option value="">Select property type</option>
            <option value="Apartment / Penthouse">Apartment / Penthouse</option>
            <option value="Independent Villa">Independent Villa</option>
            <option value="Retail / Boutique">Retail / Boutique</option>
            <option value="Studio / Office">Studio / Office</option>
            <option value="Hospitality">Hospitality</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="projectArea"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Approximate Project Area
          </label>
          <input
            id="projectArea"
            name="projectArea"
            type="text"
            placeholder="e.g. 2,800 sq. ft."
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="budget"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
          >
            Preferred Budget
          </label>
          <select
            id="budget"
            name="budget"
            className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
          >
            <option value="">Select budget range</option>
            <option value="₹15L – ₹30L">₹15L – ₹30L</option>
            <option value="₹30L – ₹60L">₹30L – ₹60L</option>
            <option value="₹60L – ₹1Cr">₹60L – ₹1Cr</option>
            <option value="₹1Cr+">₹1Cr+</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="timeline"
          className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
        >
          Expected Starting Timeline
        </label>
        <select
          id="timeline"
          name="timeline"
          className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
        >
          <option value="">Select timeline</option>
          <option value="Immediately">Immediately</option>
          <option value="Within 1–3 Months">Within 1–3 Months</option>
          <option value="Within 3–6 Months">Within 3–6 Months</option>
          <option value="Exploring / Planning">Exploring / Planning</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="description"
          className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
        >
          Project Description *
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={4}
          placeholder="Tell us about your space, lifestyle, and what you hope to feel..."
          className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm text-[#262626] focus:border-[#734E39] focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="referenceImage"
          className="block text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80"
        >
          Optional Reference Image (JPG, PNG, WebP — max 5MB)
        </label>
        <label
          htmlFor="referenceImage"
          className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#BF9B7A] bg-[#F6F3EE]/40 px-4 py-3.5 text-sm text-[#262626]/70 hover:bg-[#D9C2AD]/15 transition-colors"
        >
          <span className="truncate">
            {fileName || "Upload floor plan or inspiration image"}
          </span>
          <Upload className="h-4 w-4 text-[#734E39] shrink-0" />
          <input
            id="referenceImage"
            name="referenceImage"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              setFileName(f ? f.name : null);
            }}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#734E39] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] transition-colors hover:bg-[#262626] disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <span>Submit Project Enquiry</span>
        )}
      </button>
    </form>
  );
}
