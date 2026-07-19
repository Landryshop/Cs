import { Hero } from "@/components/home/hero";
import { Expertise } from "@/components/home/expertise";
import { StatsBar } from "@/components/home/stats-bar";
import { WhyChoose } from "@/components/home/why-choose";
import { RealisationsAndTestimonials } from "@/components/home/realisations";
import { Partners } from "@/components/home/partners";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const [projects, testimonials] = await Promise.all([
    prisma.project.findMany({ take: 4, orderBy: { title: "asc" } }),
    prisma.testimonial.findMany({ take: 6 }),
  ]);

  return (
    <>
      <Hero />
      <Expertise />
      <StatsBar />
      <WhyChoose />
      <RealisationsAndTestimonials
        projects={projects}
        testimonials={testimonials}
      />
      <Partners />
    </>
  );
}
