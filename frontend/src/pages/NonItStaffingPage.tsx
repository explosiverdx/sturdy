import { PageHero } from "@/components/PageHero";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { nonItServices } from "@/lib/site";

export default function NonItStaffingPage() {
  useDocumentTitle("Non-IT Staffing Solutions");

  return (
    <>
      <PageHero
        eyebrow="Non-IT Staffing Solutions"
        title="Skilled professionals beyond technology."
        description="Broad non-IT recruitment support for operational, commercial, and specialized workforce needs."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services", href: "/services" },
          { label: "Non-IT Staffing" },
        ]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {nonItServices.map((service, index) => (
            <article key={service} className="rounded-2xl border border-line bg-white px-6 py-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-teal uppercase">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-display text-xl font-bold text-ink">{service}</h2>
              <p className="mt-3 text-sm text-muted">
                Targeted sourcing, screening, and coordination for {service.toLowerCase()} across
                contract and permanent requirements.
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
