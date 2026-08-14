export type Certification = {
  title: string;
  issuer: string;
  date: string;
  url?: string;
};

export type Publication = {
  title: string;
  venue: string;
  date: string;
  url?: string;
  authors?: string;
};

// Empty by design — nothing to publish yet. Both /credentials sections
// render a designed empty state rather than placeholder content.
export const certifications: Certification[] = [];
export const publications: Publication[] = [];
