export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Company Overview", href: "/#overview" },
      { label: "Why Choose Sturdy Alliance?", href: "/#why-choose" },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about#who-we-are" },
      { label: "Our Vision & Mission", href: "/about#vision-mission" },
      { label: "Leadership Team", href: "/about#leadership" },
      { label: "Our Values", href: "/about#values" },
      {
        label: "Industries We Serve",
        href: "/about/industries",
        children: [
          { label: "Information Technology", href: "/about/industries#information-technology" },
          { label: "Healthcare & Healthcare IT", href: "/about/industries#healthcare" },
          { label: "Banking & Finance", href: "/about/industries#banking-finance" },
          { label: "Engineering & Manufacturing", href: "/about/industries#engineering-manufacturing" },
          { label: "Construction & Infrastructure", href: "/about/industries#construction" },
          { label: "Telecom & Networking", href: "/about/industries#telecom" },
          { label: "Retail & E-Commerce", href: "/about/industries#retail" },
          { label: "Logistics & Supply Chain", href: "/about/industries#logistics" },
          { label: "Business & Professional Services", href: "/about/industries#professional-services" },
        ],
      },
    ],
  },
  {
    label: "Our Services",
    href: "/services",
    children: [
      {
        label: "IT Staffing Solutions",
        href: "/services/it-staffing",
        children: [
          { label: "C2C Staffing", href: "/services/it-staffing#c2c-staffing" },
          { label: "W2 Staffing", href: "/services/it-staffing#w2-staffing" },
          { label: "Contract-to-Hire", href: "/services/it-staffing#contract-to-hire" },
          { label: "Permanent IT Recruitment", href: "/services/it-staffing#permanent-it-recruitment" },
          { label: "Bench Marketing", href: "/services/it-staffing#bench-marketing" },
          { label: "Technical Recruitment", href: "/services/it-staffing#technical-recruitment" },
          { label: "Software & Application Development", href: "/services/it-staffing#software-application-development" },
          { label: "Cloud, Data & DevOps Recruitment", href: "/services/it-staffing#cloud-data-devops" },
        ],
      },
      {
        label: "Non-IT Staffing Solutions",
        href: "/services/non-it-staffing",
      },
      {
        label: "International Recruitment",
        href: "/services/international",
        children: [
          { label: "United States", href: "/services/international/united-states" },
          { label: "United Kingdom", href: "/services/international/united-kingdom" },
          { label: "Canada", href: "/services/international/canada" },
          { label: "Gulf Countries", href: "/services/international/gulf-countries" },
        ],
      },
      {
        label: "Legal & Compliance",
        href: "/services/legal-compliance",
      },
    ],
  },
  {
    label: "Career Support",
    href: "/career-support",
    children: [
      { label: "Explore Career Opportunities", href: "/career-support#opportunities" },
      { label: "Resume & LinkedIn Optimisation", href: "/career-support#resume" },
      { label: "Interview Preparation", href: "/career-support#interview" },
      { label: "Consultant Profile Marketing", href: "/career-support#marketing" },
      { label: "Job Application Support", href: "/career-support#applications" },
      { label: "Career Guidance", href: "/career-support#guidance" },
    ],
  },
  {
    label: "Success Stories",
    href: "/success-stories",
    children: [
      { label: "USA IT Staffing Projects", href: "/success-stories?region=USA" },
      { label: "UK Recruitment Projects", href: "/success-stories?region=UK" },
      { label: "Canada Recruitment Projects", href: "/success-stories?region=CANADA" },
      { label: "Gulf Recruitment Projects", href: "/success-stories?region=GULF" },
      { label: "Non-IT Hiring Success Stories", href: "/success-stories?region=NON_IT" },
      { label: "Client Testimonials", href: "/success-stories#testimonials" },
      { label: "Candidate Success Stories", href: "/success-stories?type=CANDIDATE_SUCCESS" },
      { label: "Recruitment Case Studies", href: "/success-stories?type=CASE_STUDY" },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact",
    children: [
      { label: "US Staffing Vendor Partnerships", href: "/contact?type=vendor" },
      { label: "Candidate Enquiries", href: "/contact?type=candidate" },
    ],
  },
];
