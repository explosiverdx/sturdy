import "./env.ts";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";
import express from "express";
import { InquiryType, type StoryRegion, type StoryType } from "@prisma/client";
import { prisma } from "./prisma.ts";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const rootDir = path.dirname(fileURLToPath(import.meta.url));

app.set("trust proxy", 1);
app.use(cors());
app.use(express.json());

const regions = new Set(["USA", "UK", "CANADA", "GULF", "NON_IT", "GENERAL"]);
const storyTypes = new Set(["PROJECT", "CLIENT_TESTIMONIAL", "CANDIDATE_SUCCESS", "CASE_STUDY"]);

function parseInquiryType(value: unknown): InquiryType {
  const raw = String(value ?? "GENERAL");
  if (raw in InquiryType) return raw as InquiryType;
  return InquiryType.GENERAL;
}

app.get("/api/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true });
  } catch {
    res.status(503).json({ ok: false });
  }
});

app.get("/api/jobs", async (_req, res) => {
  try {
    const jobs = await prisma.jobOpportunity.findMany({
      where: { active: true },
      orderBy: { createdAt: "desc" },
      take: 6,
    });
    res.json(jobs);
  } catch {
    res.status(500).json({ error: "Unable to load jobs" });
  }
});

app.get("/api/stories", async (req, res) => {
  try {
    const region = typeof req.query.region === "string" ? req.query.region : undefined;
    const type = typeof req.query.type === "string" ? req.query.type : undefined;
    const stories = await prisma.successStory.findMany({
      where: {
        published: true,
        ...(region && regions.has(region) ? { region: region as StoryRegion } : {}),
        ...(type && storyTypes.has(type) ? { type: type as StoryType } : {}),
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });
    res.json(stories);
  } catch {
    res.status(500).json({ error: "Unable to load stories" });
  }
});

app.get("/api/testimonials", async (_req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    });
    res.json(testimonials);
  } catch {
    res.status(500).json({ error: "Unable to load testimonials" });
  }
});

app.post("/api/inquiries", async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "").trim();
  const phone = String(req.body?.phone ?? "").trim() || null;
  const company = String(req.body?.company ?? "").trim() || null;
  const message = String(req.body?.message ?? "").trim();
  const type = parseInquiryType(req.body?.type);

  if (!name || !email || !message) {
    res.status(400).json({ ok: false, message: "Please complete name, email, and message." });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ ok: false, message: "Please provide a valid email address." });
    return;
  }

  try {
    await prisma.contactInquiry.create({
      data: { name, email, phone, company, message, type },
    });
    res.json({
      ok: true,
      message: "Thank you. Your enquiry has been received. Our team will respond shortly.",
    });
  } catch {
    res.status(500).json({
      ok: false,
      message: "We could not save your enquiry right now. Please email info@sturdyalliance.com.",
    });
  }
});

if (process.env.NODE_ENV === "production") {
  const distDir = path.resolve(rootDir, "../../frontend/dist");
  app.use(express.static(distDir));
  app.use((_req, res) => {
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
