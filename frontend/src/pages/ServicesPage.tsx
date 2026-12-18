import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const categories = [
  {
    href: "/services/it-staffing",
    title: "IT Staffing Solutions",
    summary: "C2C, W2, contract-to-hire, permanent IT recruitment, and bench marketing.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    href: "/services/non-it-staffing",
    title: "Non-IT Staffing Solutions",
    summary: "Healthcare, engineering, finance, sales, operations, logistics, and volume hiring.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    href: "/services/international",
    title: "International Recruitment",
    summary: "USA, UK, Canada, and Gulf market hiring for IT and skilled professionals.",
    image:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    href: "/services/legal-compliance",
    title: "Legal & Compliance",
    summary: "Work authorisation, verification, documentation, privacy, and ethical recruitment.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ServicesPage() {
  useDocumentTitle("Our Services");

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Staffing solutions built for speed, compliance, and fit."
        description="From US C2C/W2 programs to international and non-IT hiring, Sturdy Alliance delivers scalable talent solutions."
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Services" }]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:px-8">
          {categories.map((category) => (
            <Link key={category.href} to={category.href} className="card-lift group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Photo
                  src={category.image}
                  alt={category.title}
                  className="transition duration-500 group-hover:scale-105"
                />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-ink">{category.title}</h2>
              <p className="mt-2 text-sm text-muted">{category.summary}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                Explore <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
