import { Mail, MapPin, Phone } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { siteConfig } from "@/lib/site";

export default function ContactPage() {
  useDocumentTitle("Contact Us");
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") ?? "GENERAL";

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s build your next hiring win."
        description="Reach us for vendor partnerships, candidate support, or client staffing programs."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">Direct channels</h2>
            <div className="mt-6 space-y-4 text-sm text-muted">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-3 text-ink hover:text-teal-muted"
              >
                <Phone className="h-5 w-5 text-teal" />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-ink hover:text-teal-muted"
              >
                <Mail className="h-5 w-5 text-teal" />
                {siteConfig.email}
              </a>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                {siteConfig.address}
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <div className="rounded-2xl bg-paper p-5">
                <h3 className="font-display font-semibold text-ink">
                  US Staffing Vendor Partnerships
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Collaborate on C2C/W2 submissions, bench marketing, and compliant delivery for US
                  requirements.
                </p>
              </div>
              <div className="rounded-2xl bg-paper p-5">
                <h3 className="font-display font-semibold text-ink">Candidate Enquiries</h3>
                <p className="mt-2 text-sm text-muted">
                  Share your profile for opportunity matching, interview prep, and consultant
                  marketing support.
                </p>
              </div>
            </div>
          </div>

          <ContactForm defaultType={type} />
        </div>
      </section>
    </>
  );
}
