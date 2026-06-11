export type Project = {
  id: number;
  title: string;
  description: string;
  highlights: string[];
  techStack?: string[];
  featured?: boolean;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Meetmo – Video Conferencing Platform",
    description:
      "Contributed to a real-time video conferencing platform by developing responsive user interfaces, integrating collaboration features, and enhancing the meeting experience through AI-powered capabilities and media optimizations.",
    highlights: [
      "Responsive meeting interface development",
      "Noise cancellation integration",
      "Document reading/transcription features",
      "Interactive widgets and collaboration tools",
      "Real-time participant management",
      "Mobile and desktop optimization",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "WebRTC", "Zustand"],
    featured: true,
  },
  {
    id: 2,
    title: "Zap.Now",
    description:
      "Built and integrated features across the Zap.Now website and mobile app—delivering responsive UI, auth flows, and localization so users get a consistent experience on web and native clients.",
    highlights: [
      "Website and mobile app UI development",
      "Signup and authentication flow integration",
      "Multi-language translation and localization",
      "API integrations for dynamic content and user settings",
      "Reusable component architecture across web and app",
      "Mobile-first, performance-focused implementation",
    ],
    liveUrl: "https://zap.now",
  },
  {
    id: 3,
    title: "4All",
    description:
      "Built responsive landing pages and user-facing experiences with a strong focus on accessibility, performance, and conversion-oriented design.",
    highlights: [
      "Responsive layouts",
      "SEO-friendly implementation",
      "Cross-browser compatibility",
      "Optimized performance",
    ],
    liveUrl: "https://4all.live",
  },
];
