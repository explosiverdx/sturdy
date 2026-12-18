import { PageHero } from "@/components/PageHero";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { siteConfig } from "@/lib/site";

const sections = [
  {
    title: "1. General Information",
    body: "This website is owned and operated by Sturdy Alliance Consultant. By accessing and using this website, you agree to comply with the terms outlined in this Legal Notice.",
  },
  {
    title: "2. Business Nature",
    body: "Sturdy Alliance Consultant provides IT staffing, recruitment, consulting, and marketing services for U.S. requirements. All services are subject to mutually agreed contracts and terms.",
  },
  {
    title: "3. No Guarantee of Employment",
    body: "We do not guarantee job placement, interviews, or employment outcomes. Results depend on market conditions, client requirements, candidate qualifications, and performance.",
  },
  {
    title: "4. Intellectual Property",
    body: "All content on this website, including text, graphics, logos, branding, design, layout, and materials, is the property of Sturdy Alliance Consultant unless otherwise stated. Unauthorized reproduction, distribution, modification, or republication is strictly prohibited.",
  },
  {
    title: "5. Copyright Notice",
    body: `© ${siteConfig.year} Sturdy Alliance Consultant. All Rights Reserved. All materials appearing on this website are protected by applicable copyright and intellectual property laws. No part of this website may be copied, reproduced, distributed, transmitted, displayed, published, or broadcast without prior written permission from Sturdy Alliance Consultant.`,
  },
  {
    title: "6. Limitation of Liability",
    body: "Sturdy Alliance Consultant shall not be held liable for any direct or indirect damages arising from use of this website, technical issues or temporary unavailability, or decisions made based on information provided on this site.",
  },
  {
    title: "7. Third-Party Links",
    body: "This website may contain links to third-party websites. We are not responsible for the content, accuracy, or policies of external websites.",
  },
  {
    title: "8. Compliance with Laws",
    body: "Users agree to use this website in accordance with applicable local, state, national, and international laws.",
  },
  {
    title: "9. Modifications",
    body: "We reserve the right to update or modify this Legal Notice at any time without prior notice. Changes will be posted on this page with an updated effective date.",
  },
  {
    title: "10. Contact Information",
    body: `Sturdy Alliance Consultant. Email: ${siteConfig.email}. Phone: ${siteConfig.phoneDisplay}.`,
  },
];

export default function LegalNoticePage() {
  useDocumentTitle("Legal Notice");

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Legal Notice"
        description={`Effective Date: ${siteConfig.year} · Last Updated: ${siteConfig.year}`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Legal Notice" }]}
      />
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-8 px-5 lg:px-8">
          {sections.map((section) => (
            <article key={section.title}>
              <h2 className="font-display text-xl font-bold text-ink">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{section.body}</p>
            </article>
          ))}
          <p className="rounded-2xl bg-paper p-5 text-sm text-ink">
            By using this website, you acknowledge that you have read and agree to this Legal
            Notice.
          </p>
        </div>
      </section>
    </>
  );
}
