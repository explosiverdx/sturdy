import { Navigate, useParams } from "react-router-dom";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { ServiceGrid } from "@/components/ServiceGrid";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { internationalRegions, itServices } from "@/lib/site";

export default function RegionPage() {
  const { region: slug } = useParams();
  const region = internationalRegions.find((item) => item.slug === slug);
  useDocumentTitle(region ? `${region.title} Recruitment` : "International Recruitment");

  if (!region) {
    return <Navigate to="/services/international" replace />;
  }

  const showUsaServices = slug === "united-states";

  return (
    <>
      <PageHero
        eyebrow="International Recruitment"
        title={`${region.title} recruitment`}
        description={region.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services", href: "/services" },
          { label: "International", href: "/services/international" },
          { label: region.title },
        ]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-ink">
                Capabilities in {region.title}
              </h2>
              <ul className="mt-6 space-y-3">
                {region.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-xl border border-line bg-paper px-5 py-4 text-ink"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl">
              <Photo src={region.image} alt={region.title} />
            </div>
          </div>

          {showUsaServices ? (
            <div className="mt-20">
              <h2 className="font-display text-3xl font-bold text-ink">
                Our USA staffing services
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                Core offerings for US C2C, W2, full-time hiring, and bench marketing programs.
              </p>
              <div className="mt-10">
                <ServiceGrid
                  services={itServices
                    .filter((service) =>
                      [
                        "c2c-staffing",
                        "w2-staffing",
                        "permanent-it-recruitment",
                        "bench-marketing",
                      ].includes(service.slug),
                    )
                    .map((service) =>
                      service.slug === "permanent-it-recruitment"
                        ? {
                            ...service,
                            title: "Full-Time Hiring",
                            summary: "Permanent IT recruitment for lasting team growth.",
                          }
                        : service,
                    )}
                  baseHref="/services/it-staffing"
                />
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
