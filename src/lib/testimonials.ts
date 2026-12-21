import { prisma } from "@/lib/prisma";

export interface PublishedTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string | null;
  projectName: string | null;
  createdAt: string;
}

export async function getPublishedTestimonials(take?: number) {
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

  return testimonials.map((testimonial) => ({
    ...testimonial,
    createdAt: testimonial.createdAt.toISOString(),
  }));
}
