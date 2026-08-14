export type ExperienceItem = {
  title: string;
  org: string;
  period: string;
  location?: string;
  points: string[];
};

// Kept in sync with the "journey" strip on the homepage (data/site.ts) —
// this is the fuller, dated version of the same real timeline.
export const education: ExperienceItem[] = [
  {
    title: "MSc Artificial Intelligence",
    org: "University of Surrey",
    period: "2026",
    location: "Guildford, United Kingdom",
    points: [
      "Research focus: drift detection, explanation, and mitigation in medical imaging AI.",
      "Coursework and project work spanning computer vision, deep learning, and reliable ML systems.",
    ],
  },
];

// No work history to publish yet — the Experience page renders this as a
// designed empty state rather than inventing one.
export const work: ExperienceItem[] = [];
