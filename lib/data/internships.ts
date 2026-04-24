export type Internship = {
  id: string;
  company: string;
  location: string;
  title: string;
  description: string;
  allowance: string;
  positions: string;
  employmentType: string;
  duration: string;
  mode: string;
  postedAt: string;
  views: string;
  urgent?: boolean;
  saved?: boolean;
  cta: string;
};

export const internshipCards: Internship[] = [
  {
    id: "google-designer",
    company: "Google Inc.",
    location: "Phnom Penh • Cambodia",
    title: "UX/UI Designer",
    description:
      "Lorem ipsum dolor sit amet consectetur. At magna natoque massa sagittis id malesuada fermentum orci. Et scelerisque gravida ornare velit.",
    allowance: "180$ allowance",
    positions: "4 positions",
    employmentType: "Full-time",
    duration: "6 months",
    mode: "On-site",
    postedAt: "2 days ago",
    views: "124 views",
    cta: "Apply now",
  },
  {
    id: "facebook-dev",
    company: "Facebook",
    location: "Phnom Penh • Cambodia",
    title: "Software Development Intern",
    description:
      "Lorem ipsum dolor sit amet consectetur. At magna natoque massa sagittis id malesuada fermentum orci. Et scelerisque gravida ornare velit.",
    allowance: "180$ allowance",
    positions: "4 positions",
    employmentType: "Full-time",
    duration: "6 months",
    mode: "On-site",
    postedAt: "2 days ago",
    views: "124 views",
    urgent: true,
    cta: "Apply now",
  },
  {
    id: "google-design-intern",
    company: "Google",
    location: "Phnom Penh • Cambodia",
    title: "UX/UI Design Intern",
    description:
      "Lorem ipsum dolor sit amet consectetur. At magna natoque massa sagittis id malesuada fermentum orci. Et scelerisque gravida ornare velit.",
    allowance: "180$ allowance",
    positions: "4 positions",
    employmentType: "Full-time",
    duration: "6 months",
    mode: "On-site",
    postedAt: "2 days ago",
    views: "124 views",
    cta: "Apply now",
  },
];

export const draftApplications: Internship[] = internshipCards.slice(0, 2).map(
  (item) => ({
    ...item,
    cta: "Continue applying",
  }),
);

export const savedInternships: Internship[] = internshipCards
  .concat(internshipCards)
  .map((item, index) => ({
    ...item,
    id: `${item.id}-${index}`,
    saved: true,
  }));

export const appliedInternships: Internship[] = internshipCards
  .concat(internshipCards)
  .map((item, index) => ({
    ...item,
    id: `${item.id}-applied-${index}`,
  }));
