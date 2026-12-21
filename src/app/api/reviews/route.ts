import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const reviewSchema = z.object({
  author: z.string().trim().min(2, "Please enter your name.").max(100),
  quote: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(1200, "Reviews must be 1200 characters or fewer."),
  role: z
    .string()
    .trim()
    .max(100)
    .optional()
    .transform((value) => value || null),
  projectName: z
    .string()
    .trim()
    .max(120)
    .optional()
    .transform((value) => value || null),
  consent: z.boolean().refine(Boolean, "Please confirm your review can be published."),
  website: z.string().max(200).optional(),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid review." }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Review validation failed." },
      { status: 400 }
    );
  }

  if (parsed.data.website?.trim()) {
    return NextResponse.json({ error: "Unable to submit review." }, { status: 400 });
  }

  try {
    const testimonial = await prisma.testimonial.create({
      data: {
        author: parsed.data.author,
        quote: parsed.data.quote,
        role: parsed.data.role,
        projectName: parsed.data.projectName,
        published: true,
      },
      select: {
        id: true,
        quote: true,
        author: true,
        role: true,
        projectName: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        review: {
          ...testimonial,
          createdAt: testimonial.createdAt.toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to save public review.", error);
    return NextResponse.json(
      { error: "We couldn't save your review. Please try again." },
      { status: 500 }
    );
  }
}
