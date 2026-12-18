import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { internationalRegions } from "@/lib/site";

export default function InternationalPage() {
  useDocumentTitle("International Recruitment");

  return (
    <>
      <PageHero
        eyebrow="International Recruitment"
        title="USA first. Global reach."
        description="Market-specific staffing support for IT and skilled professionals across key regions."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services", href: "/services" },
          { label: "International" },
        ]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2 lg:px-8">
          {internationalRegions.map((region) => (
            <Link
              key={region.slug}
              to={`/services/international/${region.slug}`}
              className="card-lift group overflow-hidden rounded-3xl border border-line bg-white"
            >
              <div className="relative aspect-[16/9]">
                <Photo
                  src={region.image}
                  alt={region.title}
                  className="transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h2 className="font-display text-2xl font-bold text-ink">{region.title}</h2>
                <p className="mt-2 text-sm text-muted">{region.summary}</p>
                <ul className="mt-4 space-y-1.5">
                  {region.services.map((service) => (
                    <li key={service} className="text-sm text-teal-muted">
                      • {service}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                  View region <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
