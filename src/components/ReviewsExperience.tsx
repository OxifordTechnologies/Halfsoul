"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Quote,
  Send,
} from "lucide-react";
import type { FormEvent, UIEvent } from "react";
import { SAMPLE_PROJECTS } from "@/lib/sample-data";
import type { PublishedTestimonial } from "@/lib/testimonials";

const reviewVisuals = SAMPLE_PROJECTS.map((project) => project.coverImage);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

function centerCardInTrack(
  track: HTMLDivElement | null,
  card: HTMLElement | null,
  behavior: ScrollBehavior
) {
  if (!track || !card) return;

  const trackBounds = track.getBoundingClientRect();
  const cardBounds = card.getBoundingClientRect();
  track.scrollTo({
    left:
      track.scrollLeft +
      cardBounds.left -
      trackBounds.left -
      (track.clientWidth - card.clientWidth) / 2,
    behavior,
  });
}

function isPublishedTestimonial(value: unknown): value is PublishedTestimonial {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.quote === "string" &&
    typeof value.author === "string" &&
    (typeof value.role === "string" || value.role === null) &&
    (typeof value.projectName === "string" || value.projectName === null) &&
    typeof value.createdAt === "string"
  );
}

export default function ReviewsExperience({
  initialReviews,
  testimonialsUnavailable,
}: {
  initialReviews: PublishedTestimonial[];
  testimonialsUnavailable: boolean;
}) {
  const [reviews, setReviews] = useState(initialReviews);
  const [activeIndex, setActiveIndex] = useState(
    Math.min(2, Math.floor(initialReviews.length / 2))
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [published, setPublished] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const formSectionRef = useRef<HTMLElement>(null);
  const reviewsSectionRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const reviewCardRefs = useRef<Array<HTMLElement | null>>([]);
  const focusNewReviewRef = useRef(false);
  const initialReviewIndexRef = useRef(
    Math.min(2, Math.floor(initialReviews.length / 2))
  );
  const scrollTargetRef = useRef<"form" | "reviews" | null>(null);

  useEffect(() => {
    const scrollTarget = scrollTargetRef.current;
    if (!scrollTarget) return;

    const target =
      scrollTarget === "form"
        ? formSectionRef.current
        : reviewsSectionRef.current;
    target?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    scrollTargetRef.current = null;
  }, [isFormOpen]);

  useEffect(() => {
    if (reviews.length === 0) return;

    const index = focusNewReviewRef.current
      ? 0
      : Math.min(initialReviewIndexRef.current, reviews.length - 1);
    centerCardInTrack(
      carouselRef.current,
      reviewCardRefs.current[index],
      focusNewReviewRef.current ? "smooth" : "auto"
    );
    focusNewReviewRef.current = false;
  }, [reviews.length]);

  function scrollToReview(index: number) {
    const nextIndex = Math.max(0, Math.min(index, reviews.length - 1));
    setActiveIndex(nextIndex);
    centerCardInTrack(
      carouselRef.current,
      reviewCardRefs.current[nextIndex],
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth"
    );
  }

  function updateActiveReview(event: UIEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    reviewCardRefs.current.forEach((card, index) => {
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      const distance = Math.abs(bounds.left + bounds.width / 2 - trackCenter);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    setActiveIndex((current) =>
      current === nearestIndex ? current : nearestIndex
    );
  }

  function toggleReviewForm() {
    setPublished(false);
    scrollTargetRef.current = isFormOpen ? "reviews" : "form";
    setIsFormOpen((isOpen) => !isOpen);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPublished(false);
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author: String(formData.get("author") ?? ""),
          quote: String(formData.get("quote") ?? ""),
          role: String(formData.get("role") ?? ""),
          projectName: String(formData.get("projectName") ?? ""),
          consent: formData.get("consent") === "on",
          website: String(formData.get("website") ?? ""),
        }),
      });
      const payload: unknown = await response.json();
      const result = isRecord(payload) ? payload : null;
      const review = result?.review;

      if (!response.ok || !result || !isPublishedTestimonial(review)) {
        setError(
          result && typeof result.error === "string"
            ? result.error
            : "We couldn't publish your review. Please try again."
        );
        return;
      }

      focusNewReviewRef.current = true;
      setActiveIndex(0);
      setReviews((current) => [review, ...current]);
      form.reset();
      setPublished(true);
      scrollTargetRef.current = "reviews";
      setIsFormOpen(false);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#F6F3EE] pb-6 pt-24 sm:pb-8 sm:pt-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-44 -top-40 hidden h-[680px] w-[680px] rounded-full border-[92px] border-[#E8D2C2]/45 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[17%] top-24 hidden h-[410px] w-[280px] rounded-t-full border border-white/80 bg-gradient-to-b from-white/60 to-[#D9C2AD]/15 lg:block"
        />
        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="max-w-4xl">
              <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] uppercase text-[#734E39]">
                <span className="h-px w-9 bg-[#BF9B7A]" />
                Client voices — HALF SOUL
              </p>
              <h1 className="text-[clamp(3rem,6.2vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.06em] text-[#734E39]">
                Stories worth{" "}
                <span className="font-light italic text-[#A87957]">
                  sharing.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-[#262626]/80 sm:text-base">
                Real experiences from the people who trusted us with their
                spaces.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleReviewForm}
              aria-expanded={isFormOpen}
              aria-controls="share-review"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#734E39] px-7 py-4 text-[10px] font-semibold tracking-[0.16em] uppercase text-white shadow-[0_12px_30px_rgba(115,78,57,0.2)] transition-[background-color,transform,box-shadow] hover:-translate-y-0.5 hover:bg-[#262626] hover:shadow-[0_16px_34px_rgba(38,38,38,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39]"
            >
              {isFormOpen ? "Close review form" : "Share your story"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {published && !isFormOpen && (
        <p
          role="status"
          className="mx-auto mb-8 flex max-w-[1440px] items-center gap-2 px-6 text-sm text-[#734E39] lg:px-12"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Your review is live below. You can share another story any time.
        </p>
      )}

      {isFormOpen && (
        <section
          ref={formSectionRef}
          id="share-review"
          className="mx-auto grid max-w-[1440px] scroll-mt-28 gap-10 px-6 pb-12 pt-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12"
        >
          <div className="max-w-md">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.24em] uppercase text-[#734E39]">
              Share your experience
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#262626] sm:text-4xl">
              Your story belongs here.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#262626]/70">
              Tell others what working with HALF SOUL was like. Reviews are
              published immediately, so only share details you are comfortable
              making public.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-[#D9C2AD]/65 bg-white/80 p-6 shadow-[0_18px_50px_rgba(84,58,43,0.08)] sm:p-8"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            {error && (
              <p
                role="alert"
                className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {error}
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block space-y-2 text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80">
                Name to display *
                <input
                  name="author"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm normal-case tracking-normal focus:border-[#734E39] focus:outline-none"
                  placeholder="Your name"
                />
              </label>
              <label className="block space-y-2 text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80">
                Project or location
                <input
                  name="projectName"
                  maxLength={120}
                  className="w-full rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm normal-case tracking-normal focus:border-[#734E39] focus:outline-none"
                  placeholder="e.g. Kochi residence"
                />
              </label>
            </div>

            <label className="block space-y-2 text-xs font-medium tracking-[0.12em] uppercase text-[#262626]/80">
              Your review *
              <textarea
                name="quote"
                required
                minLength={10}
                maxLength={1200}
                rows={5}
                className="w-full resize-y rounded-xl border border-[#D9C2AD] bg-[#F6F3EE]/60 px-4 py-3 text-sm normal-case tracking-normal focus:border-[#734E39] focus:outline-none"
                placeholder="Share what stood out about your experience..."
              />
            </label>

            <label className="flex items-start gap-3 text-sm leading-relaxed text-[#262626]/75">
              <input
                name="consent"
                type="checkbox"
                required
                className="mt-1 accent-[#734E39]"
              />
              <span>
                I confirm this is my genuine experience and agree to publish
                this review with my name.
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#734E39] px-6 py-3.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F6F3EE] transition-colors hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Publish review
                </>
              )}
            </button>
          </form>
        </section>
      )}

      <section className="bg-[#F6F3EE] pb-20 sm:pb-28">
        <div
          ref={reviewsSectionRef}
          id="review-stories"
          className="mx-auto max-w-[1440px] scroll-mt-24 px-6 lg:px-12"
        >
          {reviews.length > 0 ? (
            <>
              <div className="mb-1 flex justify-end">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#734E39]/70">
                  {String(reviews.length).padStart(2, "0")} client{" "}
                  {reviews.length === 1 ? "story" : "stories"}
                </p>
              </div>

              <div
                ref={carouselRef}
                aria-label="Client stories"
                aria-roledescription="carousel"
                onScroll={updateActiveReview}
                className="flex snap-x snap-mandatory items-center gap-4 overflow-x-auto overflow-y-hidden py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{
                  paddingInline: "max(1.5rem, calc(50% - 160px))",
                }}
              >
                {reviews.map((review, index) => {
                  const isActive = index === activeIndex;
                  const visual =
                    reviewVisuals[index % reviewVisuals.length] ??
                    "/services/warm-modern-kitchen-half-soul-palette.png";

                  return (
                    <article
                      key={review.id}
                      ref={(card) => {
                        reviewCardRefs.current[index] = card;
                      }}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`Review ${index + 1} of ${reviews.length}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative flex w-[min(78vw,320px)] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] border px-5 pb-5 pt-6 transition-[transform,background-color,box-shadow,border-color] duration-500 sm:px-6 ${
                        isActive
                          ? "-translate-y-2 scale-100 border-white/50 bg-[#BF9B7A] text-white shadow-[0_28px_70px_rgba(115,78,57,0.28)]"
                          : "scale-[0.94] border-white/80 bg-[#E9D4C2] text-[#3B2A20] shadow-[0_18px_45px_rgba(84,58,43,0.1)]"
                      }`}
                    >
                      <div className="flex items-center gap-3 pr-7">
                        <div
                          aria-hidden="true"
                          className={`grid h-14 w-14 shrink-0 place-items-center rounded-full border-4 text-sm font-semibold tracking-[0.08em] ${
                            isActive
                              ? "border-white/30 bg-white/15 text-white"
                              : "border-white/70 bg-[#734E39] text-white"
                          }`}
                        >
                          {getInitials(review.author) || "HS"}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">
                            {review.author}
                          </p>
                          <p
                            className={`mt-0.5 truncate text-xs ${
                              isActive ? "text-white/75" : "text-[#734E39]/80"
                            }`}
                          >
                            {review.projectName ||
                              review.role ||
                              "HALF SOUL client"}
                          </p>
                        </div>
                      </div>

                      <Quote
                        aria-hidden="true"
                        className={`absolute right-5 top-6 h-8 w-8 ${
                          isActive ? "text-white/70" : "text-[#A87957]/80"
                        }`}
                      />

                      <blockquote className="mt-6 flex-1 text-[15px] leading-[1.65] tracking-[-0.01em]">
                        “{review.quote}”
                      </blockquote>

                      <div className="relative mt-6 h-32 shrink-0 overflow-hidden rounded-2xl border border-white/30">
                        <Image
                          src={visual}
                          alt=""
                          fill
                          sizes="320px"
                          className="object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#262626]/55 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 rounded-full border border-white/30 bg-[#262626]/35 px-3 py-1 text-[8px] font-semibold tracking-[0.16em] uppercase text-white backdrop-blur-sm">
                          Interior inspiration
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => scrollToReview(activeIndex - 1)}
                  disabled={activeIndex === 0 || reviews.length < 2}
                  aria-label="Previous review"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#734E39]/55 text-[#734E39] transition-colors hover:bg-[#734E39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>

                <div className="flex items-center gap-2">
                  {Array.from(
                    { length: Math.min(reviews.length, 5) },
                    (_, dot) => {
                      const firstVisibleDot = Math.max(
                        0,
                        Math.min(activeIndex - 2, reviews.length - 5)
                      );
                      const index = firstVisibleDot + dot;
                      const isActive = index === activeIndex;

                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => scrollToReview(index)}
                          aria-label={`Go to review ${index + 1}`}
                          aria-current={isActive ? "true" : undefined}
                          className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] ${
                            isActive
                              ? "w-8 bg-[#734E39]"
                              : "w-2.5 bg-[#BF9B7A]/55 hover:bg-[#734E39]/70"
                          }`}
                        />
                      );
                    }
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => scrollToReview(activeIndex + 1)}
                  disabled={
                    activeIndex >= reviews.length - 1 || reviews.length < 2
                  }
                  aria-label="Next review"
                  className="grid h-12 w-12 place-items-center rounded-full border border-[#734E39]/55 text-[#734E39] transition-colors hover:bg-[#734E39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#734E39] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-2xl rounded-[32px] border border-[#D9C2AD]/70 bg-white/70 px-8 py-14 text-center shadow-[0_24px_70px_rgba(84,58,43,0.08)]">
              <Quote
                aria-hidden="true"
                className="mx-auto mb-5 h-10 w-10 text-[#BF9B7A]"
              />
              {testimonialsUnavailable ? (
                <>
                  <h2 className="text-2xl font-medium tracking-tight text-[#734E39] sm:text-3xl">
                    Client stories are temporarily unavailable.
                  </h2>
                  <p role="status" className="mt-3 text-sm leading-6 text-[#262626]/70">
                    Please try again later.
                  </p>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-medium tracking-tight text-[#734E39] sm:text-3xl">
                    Be the first to share your story.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#262626]/70">
                    Your experience can help someone else feel at home.
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
