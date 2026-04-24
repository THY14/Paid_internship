"use client";

import { useState } from "react";
import Link from "next/link";
import { InternshipCard, InternshipCardProps } from "../../components/internship/internshipCard";

// ─── Sample Data

const INTERNSHIPS: Omit<InternshipCardProps, "isSaved" | "onSave" | "onShare">[] = [
  {
    id: 1,
    companyLogo: "/logos/google.png",
    companyName: "Google",
    location: "Phnom Penh • Cambodia",
    title: "UX/UI Design Intern",
    isUrgent: false,
    description:
      "Lorem ipsum dolor sit amet consectetur. At magna natoque massa sagittis id malesuada fermentum orci. Et scelerisque gravida ornare velit.",
    tags: [
      { label: "100$ allowance", variant: "green" },
      { label: "4 positions" },
      { label: "Full-time" },
      { label: "6 months" },
      { label: "On-site" },
    ],
    postedAt: "2 days ago",
    views: 124,
    applyUrl: "/internships/1",
  },
  {
    id: 2,
    companyLogo: "/logos/facebook.png",
    companyName: "Facebook",
    location: "Phnom Penh • Cambodia",
    title: "UX/UI Designer",
    isUrgent: true,
    description:
      "Lorem ipsum dolor sit amet consectetur. At magna natoque massa sagittis id malesuada fermentum orci. Et scelerisque gravida ornare velit.",
    tags: [
      { label: "100$ allowance", variant: "green" },
      { label: "4 positions" },
      { label: "Full-time" },
      { label: "6 months" },
      { label: "On-site" },
    ],
    postedAt: "2 days ago",
    views: 124,
    applyUrl: "/internships/2",
  },
  {
    id: 3,
    companyLogo: "/logos/x.png",
    companyName: "X",
    location: "Phnom Penh • Cambodia",
    title: "Data Analysis Intern",
    isUrgent: false,
    description:
      "Lorem ipsum dolor sit amet consectetur. At magna natoque massa sagittis id malesuada fermentum orci. Et scelerisque gravida ornare velit.",
    tags: [
      { label: "100$ allowance", variant: "green" },
      { label: "4 positions" },
      { label: "Full-time" },
      { label: "6 months" },
      { label: "On-site" },
    ],
    postedAt: "2 days ago",
    views: 124,
    applyUrl: "/internships/3",
  },
  {
    id: 4,
    companyLogo: "/logos/github.png",
    companyName: "GitHub",
    location: "Phnom Penh • Cambodia",
    title: "Business Development Intern",
    isUrgent: false,
    description:
      "Lorem ipsum dolor sit amet consectetur. At magna natoque massa sagittis id malesuada fermentum orci. Et scelerisque gravida ornare velit.",
    tags: [
      { label: "100$ allowance", variant: "green" },
      { label: "4 positions" },
      { label: "Full-time" },
      { label: "6 months" },
      { label: "On-site" },
    ],
    postedAt: "2 days ago",
    views: 124,
    applyUrl: "/internships/4",
  },
];
// ─── Section ──────────────────────────────────────────────────────────────────

export function LatestJobOpenings() {
  const [savedIds, setSavedIds] = useState<Set<string | number>>(new Set());

  function handleSave(id: string | number) {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  function handleShare(id: string | number) {
    const url = `${window.location.origin}/internships/${id}`;
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied to clipboard!");
    });
  }

  return (
    <section className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10">
      {/* Section header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[22px] font-bold text-[#1a202c]">
            <span style={{ color: "#c0392b" }}>Latest and Top</span> Job Openings
          </h2>
          <p className="mt-1 text-[14px] text-[#8a92a0]">
            Explore the latest paid internships and take your next big step today.
          </p>
        </div>

        <Link
          href="/internships"
          className="flex-shrink-0 rounded-lg border border-[#e8eaed] bg-white px-4 py-2 text-[13px] font-medium text-[#1a202c] transition-colors hover:bg-[#f5f5f5]"
        >
          View all jobs
        </Link>
      </div>

      {/* Cards */}
      <div className="mt-6 flex flex-col gap-4">
        {INTERNSHIPS.map((internship) => (
          <InternshipCard
            key={internship.id}
            {...internship}
            isSaved={savedIds.has(internship.id)}
            onSave={handleSave}
            onShare={handleShare}
          />
        ))}
      </div>
    </section>
  );
}