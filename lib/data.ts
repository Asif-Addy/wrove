export type Challenge = {
  id: string;
  title: string;
  category: string;
  difficulty: "Foundation" | "Intermediate" | "Advanced";
  description: string;
  source: string;
  sourceType: string;
  duration: string;
  skills: string[];
  progress: number;
  status: "Not started" | "In progress" | "Submitted" | "Verified";
  deliverables: string[];
};

export const challenges: Challenge[] = [
  {
    id: "realtime-collaboration",
    title: "Build a multiplayer presence system",
    category: "Systems",
    difficulty: "Advanced",
    description:
      "Design and ship a presence layer that shows active collaborators, cursor positions, and graceful disconnect states.",
    source: "Distributed Systems Fundamentals",
    sourceType: "Course",
    duration: "6–8 hours",
    skills: ["WebSockets", "Redis", "System design"],
    progress: 68,
    status: "In progress",
    deliverables: [
      "Working multi-user demo",
      "Presence architecture note",
      "Failure-mode recording",
    ],
  },
  {
    id: "accessible-checkout",
    title: "Rebuild checkout for keyboard-only buyers",
    category: "Frontend",
    difficulty: "Intermediate",
    description:
      "Create a complete checkout flow that meets WCAG 2.2 AA and documents every accessibility decision.",
    source: "Practical Web Accessibility",
    sourceType: "Documentation",
    duration: "4–6 hours",
    skills: ["Accessibility", "React", "Testing"],
    progress: 100,
    status: "Verified",
    deliverables: [
      "Deployed checkout flow",
      "Automated audit report",
      "Keyboard walkthrough",
    ],
  },
  {
    id: "activation-analysis",
    title: "Find the activation event in a SaaS dataset",
    category: "Data",
    difficulty: "Intermediate",
    description:
      "Explore product event data, identify the strongest retention signal, and present a defensible activation metric.",
    source: "SQL for Product Analytics",
    sourceType: "Course",
    duration: "5–7 hours",
    skills: ["SQL", "Product analytics", "Data storytelling"],
    progress: 0,
    status: "Not started",
    deliverables: [
      "Analysis notebook",
      "Activation metric memo",
      "Executive dashboard",
    ],
  },
  {
    id: "edge-cache",
    title: "Design an observable edge cache",
    category: "Backend",
    difficulty: "Advanced",
    description:
      "Implement a cache with stale-while-revalidate behavior, metrics, and a clear strategy for invalidation.",
    source: "Caching at Scale",
    sourceType: "Article series",
    duration: "7–9 hours",
    skills: ["Caching", "Observability", "TypeScript"],
    progress: 22,
    status: "In progress",
    deliverables: [
      "Cache implementation",
      "Metrics dashboard",
      "Load-test analysis",
    ],
  },
];

export const resources = [
  {
    title: "Distributed Systems Fundamentals",
    provider: "Educative",
    type: "Course",
    progress: 100,
    lessons: 42,
    challenges: 3,
    accent: "blue",
  },
  {
    title: "Practical Web Accessibility",
    provider: "web.dev",
    type: "Documentation",
    progress: 100,
    lessons: 18,
    challenges: 2,
    accent: "green",
  },
  {
    title: "SQL for Product Analytics",
    provider: "Mode",
    type: "Course",
    progress: 76,
    lessons: 21,
    challenges: 1,
    accent: "amber",
  },
  {
    title: "Caching at Scale",
    provider: "High Scalability",
    type: "Article series",
    progress: 54,
    lessons: 8,
    challenges: 1,
    accent: "violet",
  },
];

export const proofProjects = [
  {
    title: "Relay — multiplayer canvas",
    challenge: "Build a multiplayer presence system",
    summary:
      "A collaborative canvas for remote design critiques with live cursors, room presence, and reconnect recovery.",
    skills: ["Next.js", "WebSockets", "Redis"],
    date: "2026-05-28",
    score: 94,
    accent: "blue",
    views: "1.8k",
  },
  {
    title: "Plaincart — accessible checkout",
    challenge: "Rebuild checkout for keyboard-only buyers",
    summary:
      "A zero-mouse checkout with resilient focus management, audible errors, and tested contrast across every state.",
    skills: ["React", "A11y", "Playwright"],
    date: "2026-04-12",
    score: 98,
    accent: "green",
    views: "2.4k",
  },
  {
    title: "Northstar — activation explorer",
    challenge: "Find the activation event in a SaaS dataset",
    summary:
      "An evidence-backed activation analysis that connects collaborative actions to 8-week retention.",
    skills: ["SQL", "Python", "Metabase"],
    date: "2026-02-20",
    score: 91,
    accent: "amber",
    views: "940",
  },
];
