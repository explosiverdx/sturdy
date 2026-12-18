import { PageHero } from "@/components/PageHero";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { siteConfig } from "@/lib/site";

export default function PrivacyPolicyPage() {
  useDocumentTitle("Privacy Policy");

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description={`Effective Date: ${siteConfig.year} · Last Updated: ${siteConfig.year}`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-8 px-5 text-sm leading-relaxed text-muted lg:px-8">
          <p>
            Sturdy Alliance Consultant (“we”, “us”, or “our”) respects your privacy. This policy
            explains how we collect, use, and protect information submitted through this website.
          </p>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Information we collect</h2>
            <p className="mt-3">
              We may collect name, email address, phone number, company details, and message content
              when you submit an enquiry. We may also collect limited technical data such as browser
              type and pages visited for site performance and security.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">How we use information</h2>
            <p className="mt-3">
              Information is used to respond to enquiries, evaluate staffing or partnership
              requests, improve our services, and maintain business records as required.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Data sharing</h2>
            <p className="mt-3">
              We do not sell personal information. We may share information with trusted service
              providers who support website or business operations, or when required by law.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Data retention & security</h2>
            <p className="mt-3">
              We retain enquiry information for as long as needed for business and legal purposes.
              We apply reasonable administrative and technical safeguards to protect information
              against unauthorized access or disclosure.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Your choices</h2>
            <p className="mt-3">
              You may contact us to request access, correction, or deletion of personal information
              you have submitted, subject to applicable legal obligations.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Contact</h2>
            <p className="mt-3">
              Questions about this Privacy Policy can be sent to {siteConfig.email} or{" "}
              {siteConfig.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
