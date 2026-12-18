export const siteConfig = {
  name: "Sturdy Alliance",
  legalName: "Sturdy Alliance Consultant",
  tagline: "Global Recruitment | Staffing | Talent Solutions",
  motto: "Alliance That Works. Results That Speak.",
  description:
    "Trusted IT staffing and consulting firm specializing in C2C & W2 contract staffing, permanent hiring, and bench marketing across the USA and UK.",
  phone: "+1861-384-1392",
  phoneDisplay: "+1 861-384-1392",
  email: "info@sturdyalliance.com",
  address: "383 Harvard St, Cambridge, MA 02138, USA",
  linkedin:
    "https://www.linkedin.com/company/sturdy-alliance-consultant/home/?viewAsMember=true",
  year: 2026,
};

export const leadership = [
  {
    name: "Aman Tripathi",
    title: "Founder & CEO",
    bio: "Aman leads Sturdy Alliance with a strong focus on ethical IT staffing, C2C/W2/FTE recruitment, and compliant bench marketing solutions across the US and UK. He drives strategic growth, builds long-term client and vendor partnerships, and ensures high-quality delivery in contract and permanent IT hiring.",
  },
  {
    name: "Himanshu Srivastav",
    title: "Co-Founder & Lead Strategist",
    bio: "Himanshu drives strategic growth at Sturdy Alliance through data-driven IT staffing, C2C/W2 recruitment, and compliant bench sales solutions across the US and UK. He specializes in workforce planning, talent acquisition strategy, and performance optimization to deliver faster placements and measurable results.",
  },
  {
    name: "Vijay Kumar",
    title: "Director of US IT Staffing & Operations",
    bio: "Vijay leads US IT staffing operations, specializing in C2C/W2 recruitment, contract placements, and bench marketing. He ensures compliant, fast, and high-quality IT talent delivery while managing client relationships and workforce planning across the United States.",
  },
] as const;

export const industries = [
  {
    slug: "information-technology",
    title: "Information Technology",
    summary:
      "Software engineering, cloud, data, cybersecurity, and enterprise IT talent for product and services organizations.",
  },
  {
    slug: "healthcare",
    title: "Healthcare & Healthcare IT",
    summary:
      "Clinical, administrative, and healthcare technology professionals supporting modern care delivery.",
  },
  {
    slug: "banking-finance",
    title: "Banking & Finance",
    summary:
      "Finance, risk, compliance, and fintech talent for banks, insurers, and financial institutions.",
  },
  {
    slug: "engineering-manufacturing",
    title: "Engineering & Manufacturing",
    summary:
      "Mechanical, electrical, industrial, and plant operations hiring for manufacturing environments.",
  },
  {
    slug: "construction",
    title: "Construction & Infrastructure",
    summary:
      "Project, site, and skilled trade talent for construction and infrastructure programs.",
  },
  {
    slug: "telecom",
    title: "Telecom & Networking",
    summary:
      "Network engineers, telecom specialists, and infrastructure professionals for connectivity programs.",
  },
  {
    slug: "retail",
    title: "Retail & E-Commerce",
    summary:
      "Merchandising, digital commerce, operations, and customer experience talent at scale.",
  },
  {
    slug: "logistics",
    title: "Logistics & Supply Chain",
    summary:
      "Warehouse, logistics, procurement, and supply chain specialists for resilient operations.",
  },
  {
    slug: "professional-services",
    title: "Business & Professional Services",
    summary:
      "HR, admin, operations, consulting, and business support professionals across industries.",
  },
] as const;

export const itServices = [
  {
    slug: "c2c-staffing",
    title: "C2C Staffing",
    summary: "Contract-to-contract IT talent coordination.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "w2-staffing",
    title: "W2 Staffing",
    summary: "W2 recruitment and employment coordination.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "contract-to-hire",
    title: "Contract-to-Hire",
    summary: "Flexible engagements that convert into full-time roles.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "permanent-it-recruitment",
    title: "Permanent IT Recruitment",
    summary: "Full-time technology hiring for lasting teams.",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "bench-marketing",
    title: "Bench Marketing",
    summary: "Compliant marketing of available consultant profiles.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "technical-recruitment",
    title: "Technical Recruitment",
    summary: "Specialized sourcing for niche engineering skill sets.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "software-application-development",
    title: "Software & Application Development",
    summary: "Full-stack, mobile, and product engineering talent.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "cloud-data-devops",
    title: "Cloud, Data & DevOps Recruitment",
    summary: "Cloud architects, data engineers, and DevOps specialists.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
  },
] as const;

export const nonItServices = [
  "Healthcare Recruitment",
  "Engineering & Manufacturing",
  "Finance & Accounting",
  "Sales & Marketing",
  "HR & Administration",
  "Operations & Management",
  "Customer Support",
  "Logistics & Supply Chain",
  "Construction & Skilled Workforce",
  "Bulk & Volume Hiring",
] as const;

export const internationalRegions = [
  {
    slug: "united-states",
    title: "United States",
    summary: "USA-first staffing across C2C, W2, FTE, and bench marketing.",
    services: [
      "C2C / W2 / FTE",
      "Contract & Permanent Hiring",
      "Bench Marketing",
      "Non-IT Recruitment",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "united-kingdom",
    title: "United Kingdom",
    summary: "IT and non-IT recruitment for UK contract and permanent roles.",
    services: [
      "IT & Non-IT Recruitment",
      "Contract & Permanent Staffing",
      "Professional Talent Acquisition",
    ],
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "canada",
    title: "Canada",
    summary: "Technology and skilled professional hiring across Canada.",
    services: [
      "IT & Technology Recruitment",
      "Skilled Professional Hiring",
      "Contract & Permanent Staffing",
    ],
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c222b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    slug: "gulf-countries",
    title: "Gulf Countries",
    summary: "Skilled, technical, engineering, and construction workforce.",
    services: [
      "Skilled & Technical Workforce",
      "Engineering & Construction Hiring",
    ],
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
  },
] as const;

export const complianceServices = [
  {
    title: "Recruitment Compliance",
    summary: "Process controls aligned with market and client requirements.",
  },
  {
    title: "Employment Eligibility & Work Authorisation",
    summary:
      "Support across CPT, OPT, STEM OPT, H-1B, H-4 EAD, Green Card, and US citizens — assessed case by case.",
  },
  {
    title: "Candidate Verification",
    summary: "Background verification coordination and documentation checks.",
  },
  {
    title: "C2C & W2 Documentation",
    summary: "Contract and employment paperwork handled with care and clarity.",
  },
  {
    title: "Data Privacy & Confidentiality",
    summary: "Responsible handling of candidate and client information.",
  },
  {
    title: "Ethical Recruitment Practices",
    summary: "Transparent, candidate-respectful, and client-aligned hiring.",
  },
] as const;

export const careerSupportItems = [
  "Resume review and professional profile improvement",
  "LinkedIn profile optimisation",
  "Relevant job opportunity identification",
  "Application and recruiter submission support",
  "Interview preparation and mock interviews",
  "Background verification coordination",
  "Candidate communication and follow-up",
  "Consultant profile marketing",
  "Career guidance for next-role planning",
] as const;

export const whyChoose = [
  {
    title: "Analytics",
    subtitle: "IT Staffing Analytics & Market Intelligence",
    body: "We leverage recruitment analytics, talent market insights, and performance metrics to optimize C2C/W2 staffing, contract hiring, and bench marketing strategies. Our data-driven approach improves submission quality, reduces turnaround time, and increases placement success rates.",
  },
  {
    title: "Strategies",
    subtitle: "Strategic Workforce & Talent Acquisition Planning",
    body: "Our strategic staffing framework aligns client hiring needs with skilled IT consultants through structured sourcing, vendor management, and compliant recruitment processes. We design scalable workforce strategies tailored for US and UK markets.",
  },
  {
    title: "Great Results",
    subtitle: "Measurable IT Staffing & Bench Marketing Results",
    body: "We focus on delivering fast placements, high-quality submissions, and long-term client partnerships. Through optimized sourcing, screening, and bench marketing coordination, we help organizations achieve consistent hiring success.",
  },
] as const;

export const values = [
  {
    title: "Integrity",
    body: "Ethical staffing, honest communication, and compliant delivery in every engagement.",
  },
  {
    title: "Speed with Quality",
    body: "Fast turnaround without compromising screening standards or submission quality.",
  },
  {
    title: "Partnership",
    body: "Long-term relationships with clients, vendors, and consultants — not transactional fills.",
  },
  {
    title: "Accountability",
    body: "Clear ownership from intake through placement, documentation, and follow-up.",
  },
] as const;
