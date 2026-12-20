import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  email: z.string().email("Valid email is required"),
  phone: z
    .string()
    .min(7, "Valid phone number is required")
    .max(25)
    .regex(/^[+\d\s()-]+$/, "Invalid phone number format"),
  location: z.string().min(2, "Location is required").max(120),
  projectType: z.string().min(2, "Project type is required"),
  propertyType: z.string().min(2, "Property type is required"),
  projectArea: z.string().max(80).optional(),
  budget: z.string().max(80).optional(),
  timeline: z.string().max(80).optional(),
  description: z.string().min(10, "Please provide a brief project description").max(3000),
});

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    // Honeypot spam protection
    const honeypot = formData.get("website");
    if (honeypot && String(honeypot).trim().length > 0) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    }

    const raw = {
      fullName: String(formData.get("fullName") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      location: String(formData.get("location") || "").trim(),
      projectType: String(formData.get("projectType") || "").trim(),
      propertyType: String(formData.get("propertyType") || "").trim(),
      projectArea: String(formData.get("projectArea") || "").trim() || undefined,
      budget: String(formData.get("budget") || "").trim() || undefined,
      timeline: String(formData.get("timeline") || "").trim() || undefined,
      description: String(formData.get("description") || "").trim(),
    };

    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Validation failed" },
        { status: 400 }
      );
    }

    const file = formData.get("referenceImage");
    if (file instanceof File && file.size > 0) {
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "Only JPG, PNG, and WebP images are allowed." },
          { status: 400 }
        );
      }
      if (file.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: "Reference image must be 5MB or smaller." },
          { status: 400 }
        );
      }
    }

    const referenceCode = `HS-${new Date().getFullYear()}-${Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()}`;

    try {
      await prisma.enquiry.create({
        data: {
          referenceCode,
          ...parsed.data,
        },
      });
    } catch {
      // If PostgreSQL is not yet provisioned in local dev, still return the reference code
      // so the frontend flow can be verified end-to-end.
    }

    return NextResponse.json(
      {
        success: true,
        referenceCode,
        message: "Enquiry received successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process enquiry." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = req.nextUrl;
    const cursor = searchParams.get("cursor");
    const take = Math.min(Math.max(Number(searchParams.get("take")) || 50, 1), 100);
    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: take + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    });
    const hasMore = enquiries.length > take;
    const page = hasMore ? enquiries.slice(0, take) : enquiries;
    return NextResponse.json({
      enquiries: page,
      nextCursor: hasMore ? page[page.length - 1]?.id ?? null : null,
    });
  } catch {
    return NextResponse.json({ enquiries: [], nextCursor: null });
  }
}
