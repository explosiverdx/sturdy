import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../.env") });

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

async function main() {
  await prisma.testimonial.deleteMany();
  await prisma.successStory.deleteMany();
  await prisma.jobOpportunity.deleteMany();

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Priya Nair",
        role: "Vendor Manager",
        company: "US IT Services Partner",
        quote:
          "Sturdy Alliance consistently delivered strong C2C profiles with clear documentation and fast turnaround. Communication stayed professional throughout the engagement.",
        rating: 5,
        featured: true,
      },
      {
        name: "James Whitfield",
        role: "Hiring Manager",
        company: "Enterprise Technology Team",
        quote:
          "Their W2 and contract-to-hire support helped us fill critical roles without compromising screening quality. A reliable partner for US staffing needs.",
        rating: 5,
        featured: true,
      },
      {
        name: "Ananya Rao",
        role: "Software Consultant",
        company: null,
        quote:
          "From LinkedIn optimisation to interview prep and submissions, the career support was practical and personal. I landed a strong contract opportunity.",
        rating: 5,
        featured: true,
      },
    ],
  });

  await prisma.successStory.createMany({
    data: [
      {
        title: "Rapid C2C bench marketing for a Java microservices program",
        summary: "Filled multiple contract roles in under three weeks for a US enterprise program.",
        content:
          "We coordinated compliant profile marketing, targeted submissions, and interview scheduling for Java and Spring specialists. The client reduced time-to-interview while maintaining submission quality standards.",
        region: "USA",
        type: "PROJECT",
        clientName: "Confidential Enterprise Client",
        industry: "Information Technology",
        featured: true,
      },
      {
        title: "W2 and FTE hybrid hiring for a cloud migration team",
        summary: "Supported mixed employment models for AWS and DevOps specialists.",
        content:
          "Sturdy Alliance balanced W2 contract capacity with permanent recruitment for platform and DevOps roles, aligning documentation and screening to client compliance requirements.",
        region: "USA",
        type: "CASE_STUDY",
        industry: "Cloud & Infrastructure",
        featured: true,
      },
      {
        title: "UK contract staffing for digital product delivery",
        summary: "Placed product engineering talent for a UK digital transformation initiative.",
        content:
          "Our UK recruitment support focused on contract and permanent product engineers, improving shortlist quality through structured technical screening and role calibration.",
        region: "UK",
        type: "PROJECT",
        industry: "Digital Services",
      },
      {
        title: "Canada technology hiring for data and analytics roles",
        summary: "Delivered skilled analytics talent for a Canadian growth-stage company.",
        content:
          "We sourced data engineers and analytics specialists for contract and permanent openings, supporting both remote and hybrid team structures.",
        region: "CANADA",
        type: "PROJECT",
        industry: "Data & Analytics",
      },
      {
        title: "Gulf engineering and construction workforce support",
        summary: "Coordinated skilled technical hiring for infrastructure programs.",
        content:
          "For Gulf market requirements, we supported engineering and construction hiring with a focus on role clarity, candidate readiness, and reliable communication with stakeholders.",
        region: "GULF",
        type: "PROJECT",
        industry: "Construction & Infrastructure",
      },
      {
        title: "Volume non-IT hiring for operations and customer support",
        summary: "Scaled non-IT hiring for multi-location operations teams.",
        content:
          "We ran structured bulk hiring for operations and customer support roles, combining volume screening with clear communication for candidates and hiring managers.",
        region: "NON_IT",
        type: "CASE_STUDY",
        industry: "Business Services",
      },
      {
        title: "Candidate success: OPT consultant placed into a US contract role",
        summary: "Profile marketing and interview prep led to a successful C2C placement.",
        content:
          "After resume and LinkedIn optimisation, mock interviews, and targeted submissions, the consultant secured a contract role aligned to their Java and cloud skill set.",
        region: "USA",
        type: "CANDIDATE_SUCCESS",
        industry: "Software Engineering",
        featured: true,
      },
    ],
  });

  await prisma.jobOpportunity.createMany({
    data: [
      {
        title: "Java Full Stack Developer (C2C)",
        location: "Remote / USA",
        employment: "C2C Contract",
        description:
          "Build and maintain enterprise Java services with Spring Boot, REST APIs, and modern front-end frameworks.",
        skills: ["Java", "Spring Boot", "React", "AWS"],
      },
      {
        title: "AWS DevOps Engineer (W2)",
        location: "Texas, USA (Hybrid)",
        employment: "W2 Contract",
        description:
          "Own CI/CD pipelines, infrastructure automation, and cloud reliability for product delivery teams.",
        skills: ["AWS", "Terraform", "Kubernetes", "CI/CD"],
      },
      {
        title: "Data Engineer",
        location: "Canada / Remote",
        employment: "Contract / Permanent",
        description:
          "Design and optimize data pipelines, warehousing models, and analytics-ready datasets.",
        skills: ["Python", "Spark", "SQL", "Airflow"],
      },
      {
        title: "Healthcare IT Analyst",
        location: "USA",
        employment: "Contract-to-Hire",
        description:
          "Support EHR workflows, integrations, and stakeholder coordination for healthcare technology programs.",
        skills: ["HL7", "EHR", "SQL", "Business Analysis"],
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
