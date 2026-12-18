export type Job = {
  id: string;
  title: string;
  location: string;
  employment: string;
  description: string;
  skills: string[];
};

export type Story = {
  id: string;
  title: string;
  summary: string;
  content: string;
  region: string;
  type: string;
  clientName: string | null;
  industry: string | null;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string | null;
  quote: string;
};

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Request failed");
  }
  return response.json() as Promise<T>;
}

export function fetchJobs() {
  return getJson<Job[]>("/api/jobs");
}

export function fetchStories(params: { region?: string; type?: string }) {
  const query = new URLSearchParams();
  if (params.region) query.set("region", params.region);
  if (params.type) query.set("type", params.type);
  const suffix = query.toString() ? `?${query.toString()}` : "";
  return getJson<Story[]>(`/api/stories${suffix}`);
}

export function fetchTestimonials() {
  return getJson<Testimonial[]>("/api/testimonials");
}

export async function submitInquiry(payload: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  type: string;
  message: string;
}) {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await response.json()) as { ok: boolean; message: string };
  return data;
}
