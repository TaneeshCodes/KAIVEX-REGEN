import type {
  ReadingScene,
  ReadingStat,
} from "@/components/ui/reading-morph-card";

export type ServiceIcon = "ai" | "web" | "mobile" | "vision" | "custom";

export interface Service {
  id: string;
  index: string;
  name: string;
  /** Shorter title used on the morph card, where the name has to stay on one line. */
  cardTitle: string;
  cardAuthor: string;
  tagline: string;
  description: string;
  synopsis: string;
  icon: ServiceIcon;
  tint: string;
  stats: ReadingStat[];
  scenes: ReadingScene[];
}

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=80`;

export const SERVICES: Service[] = [
  {
    id: "ai",
    index: "01",
    name: "AI & Machine Learning",
    cardTitle: "Applied AI",
    cardAuthor: "Kaivex · Machine Learning",
    tagline: "Models that earn their place in production.",
    description:
      "LLM workflows, predictive models, and production MLOps pipelines built around your data.",
    synopsis:
      "We take AI from a promising notebook to a monitored service — retrieval, evaluation, guardrails, and the pipelines that keep it honest under real traffic.",
    icon: "ai",
    tint: "rgba(221, 173, 149, 0.45)",
    stats: [
      { value: "6–10 wks", label: "First release" },
      { value: "2–3", label: "Senior engineers" },
      { value: "Evals", label: "Built in" },
      { value: "Ongoing", label: "Support", restOnly: true },
    ],
    scenes: [
      { src: img("1677442136019-21780ecad995"), alt: "Abstract neural network light trails" },
      { src: img("1620712943543-bcc4688e7485"), alt: "A robotic hand reaching through digital code" },
      { src: img("1555949963-aa79dcee981c"), alt: "Machine learning code on a dark monitor" },
      { src: img("1518770660439-4636190af475"), alt: "Close-up of a circuit board" },
      { src: img("1451187580459-43490279c0fa"), alt: "Glowing global data network" },
    ],
  },
  {
    id: "web",
    index: "02",
    name: "Web Engineering",
    cardTitle: "Web Platforms",
    cardAuthor: "Kaivex · Web Engineering",
    tagline: "Fast, resilient platforms that can grow.",
    description:
      "High-performance web apps, SaaS platforms, and scalable cloud APIs.",
    synopsis:
      "Design systems, typed APIs, and cloud infrastructure that ship together — accessible interfaces on the surface, observable services underneath.",
    icon: "web",
    tint: "rgba(140, 188, 236, 0.42)",
    stats: [
      { value: "4–8 wks", label: "To launch" },
      { value: "99.9%", label: "Uptime target" },
      { value: "2–4", label: "Senior engineers" },
      { value: "Ongoing", label: "Support", restOnly: true },
    ],
    scenes: [
      { src: img("1461749280684-dccba630e2f6"), alt: "Source code on a laptop screen" },
      { src: img("1498050108023-c5249f4df085"), alt: "A developer's laptop with code" },
      { src: img("1555066931-4365d14bab8c"), alt: "JavaScript code on a monitor" },
      { src: img("1519389950473-47ba0277781c"), alt: "A product team collaborating over laptops" },
      { src: img("1504639725590-34d0984388bd"), alt: "A developer working at a desk" },
    ],
  },
  {
    id: "mobile",
    index: "03",
    name: "Mobile Apps",
    cardTitle: "Mobile Apps",
    cardAuthor: "Kaivex · iOS & Android",
    tagline: "Products that feel native in the hand.",
    description:
      "Native and cross-platform iOS and Android products built for speed.",
    synopsis:
      "Native-feeling products from a single codebase, with offline states, push, and release pipelines handled before the first store submission.",
    icon: "mobile",
    tint: "rgba(176, 174, 198, 0.45)",
    stats: [
      { value: "4–8 wks", label: "To launch" },
      { value: "2 platforms", label: "One codebase" },
      { value: "2–3", label: "Senior engineers" },
      { value: "Store ready", label: "Release", restOnly: true },
    ],
    scenes: [
      { src: img("1512941937669-90a1b58e7e9c"), alt: "A hand holding a smartphone" },
      { src: img("1551650975-87deedd944c3"), alt: "Mobile app screens on a phone" },
      { src: img("1526498460520-4c246339dccb"), alt: "A smartphone on a desk" },
      { src: img("1607252650355-f7fd0460ccdb"), alt: "A phone showing a mobile interface" },
      { src: img("1512428559087-560fa5ceab42"), alt: "A smartphone in everyday use" },
    ],
  },
  {
    id: "vision",
    index: "04",
    name: "Computer Vision",
    cardTitle: "Vision Systems",
    cardAuthor: "Kaivex · Computer Vision",
    tagline: "Cameras in, decisions out.",
    description:
      "Real-time detection, inspection, segmentation, and edge inference.",
    synopsis:
      "Detection, inspection, and segmentation models tuned for the lighting, latency, and hardware you actually have — from the first camera to the edge deployment.",
    icon: "vision",
    tint: "rgba(186, 217, 230, 0.6)",
    stats: [
      { value: "Real-time", label: "Inference" },
      { value: "Edge", label: "Deployable" },
      { value: "Custom", label: "Models" },
      { value: "On-prem", label: "Optional", restOnly: true },
    ],
    scenes: [
      { src: img("1550751827-4bd374c3f58b"), alt: "A dark server room lit in blue" },
      { src: img("1526374965328-7f61d4dc18c5"), alt: "Green data streams across a dark screen" },
      { src: img("1485827404703-89b55fcc595e"), alt: "A robot in a laboratory" },
      { src: img("1531297484001-80022131f5a1"), alt: "A laptop showing analytics" },
      { src: img("1504384308090-c894fdcc538d"), alt: "An engineer reviewing a screen in a studio" },
    ],
  },
  {
    id: "custom",
    index: "05",
    name: "Custom Software",
    cardTitle: "Custom Builds",
    cardAuthor: "Kaivex · Product Engineering",
    tagline: "Software shaped around how you work.",
    description:
      "End-to-end internal tools, integrations, and bespoke architecture.",
    synopsis:
      "Internal tools, integrations, and bespoke platforms that fit the way your team already works — with clean handover and no black boxes.",
    icon: "custom",
    tint: "rgba(235, 201, 174, 0.55)",
    stats: [
      { value: "End-to-end", label: "Delivery" },
      { value: "Your stack", label: "Integrated" },
      { value: "2–4", label: "Senior engineers" },
      { value: "Full IP", label: "Ownership", restOnly: true },
    ],
    scenes: [
      { src: img("1558494949-ef010cbdcc31"), alt: "Rows of servers in a data centre" },
      { src: img("1551288049-bebda4e38f71"), alt: "A dashboard with charts" },
      { src: img("1454165804606-c3d57bc86b40"), alt: "A team planning around a table" },
      { src: img("1521737604893-d14cc237f11d"), alt: "A team working together" },
      { src: img("1531482615713-2afd69097998"), alt: "Colleagues reviewing work on a laptop" },
    ],
  },
];
