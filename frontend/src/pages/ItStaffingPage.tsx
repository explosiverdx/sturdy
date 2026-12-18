import { PageHero } from "@/components/PageHero";
import { ServiceGrid } from "@/components/ServiceGrid";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { itServices } from "@/lib/site";

export default function ItStaffingPage() {
  useDocumentTitle("IT Staffing Solutions");

  return (
    <>
      <PageHero
        eyebrow="IT Staffing Solutions"
        title="Technology talent for contract and permanent needs."
        description="Specialized IT recruitment across development, cloud, data, DevOps, and enterprise roles."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Services", href: "/services" },
          { label: "IT Staffing" },
        ]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <ServiceGrid services={itServices} baseHref="/services/it-staffing" />
        </div>
      </section>
    </>
  );
}
