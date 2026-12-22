import { prisma } from "@/lib/prisma";

export interface PublishedTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string | null;
  projectName: string | null;
  createdAt: string;
}

export interface PublishedTestimonialsResult {
  testimonials: PublishedTestimonial[];
  unavailable: boolean;
}

export async function getPublishedTestimonials(
  take?: number
): Promise<PublishedTestimonialsResult> {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      ...(take === undefined ? {} : { take }),
      select: {
        id: true,
        quote: true,
        author: true,
        role: true,
        projectName: true,
        createdAt: true,
      },
    });

    return {
      testimonials: testimonials.map((testimonial) => ({
        ...testimonial,
        createdAt: testimonial.createdAt.toISOString(),
      })),
      unavailable: false,
    };
  } catch (error) {
    console.error("Could not load published testimonials.", error);
    return { testimonials: [], unavailable: true };
  }
}
