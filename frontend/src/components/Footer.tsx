import { Link } from "react-router-dom";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Industries", href: "/about/industries" },
      { label: "Success Stories", href: "/success-stories" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "IT Staffing", href: "/services/it-staffing" },
      { label: "Non-IT Staffing", href: "/services/non-it-staffing" },
      { label: "International", href: "/services/international" },
      { label: "Legal & Compliance", href: "/services/legal-compliance" },
    ],
  },
  {
    title: "Candidates",
    links: [
      { label: "Career Support", href: "/career-support" },
      { label: "Explore Roles", href: "/career-support#opportunities" },
      { label: "Candidate Enquiry", href: "/contact?type=candidate" },
      { label: "Vendor Partnerships", href: "/contact?type=vendor" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer relative z-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.3fr_2fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/logo-mark.jpg"
              alt=""
              className="h-12 w-12 rounded-xl object-cover ring-1 ring-white/10"
            />
            <div>
              <div className="font-display text-xl font-bold tracking-wide">STURDY ALLIANCE</div>
              <p className="text-xs tracking-wide text-teal">Consultant</p>
            </div>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {siteConfig.description}
          </p>
          <p className="mt-3 text-sm italic text-teal">“{siteConfig.motto}”</p>
          <div className="mt-6 space-y-3 text-sm text-white/80">
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:text-teal">
              <Phone className="h-4 w-4 text-teal" />
              {siteConfig.phoneDisplay}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-teal">
              <Mail className="h-4 w-4 text-teal" />
              {siteConfig.email}
            </a>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              {siteConfig.address}
            </p>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-teal"
            >
              <ExternalLink className="h-4 w-4 text-teal" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="font-display text-sm font-semibold tracking-wide text-teal uppercase">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href} className="text-sm text-white/70 hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {siteConfig.year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link to="/legal-notice" className="hover:text-white">
              Legal Notice
            </Link>
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
