"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MouseEvent } from "react";

// Types 

export type InternshipTag = {
  label: string;
  variant?: "green" | "default";
};

export type InternshipCardProps = {
  id: string | number;
  companyLogo: string;
  companyName: string;
  location: string;
  title: string;
  description: string;
  tags: InternshipTag[];
  postedAt: string;
  views: number;
  applyUrl: string;
  isSaved?: boolean;
  onSave?: (id: string | number) => void;
  onShare?: (id: string | number) => void;
};

function BookmarkIcon({ filled }: { filled?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// ─── Component ──

export function InternshipCard({
  id,
  companyLogo,
  companyName,
  location,
  title,
  description,
  tags,
  postedAt,
  views,
  applyUrl,
  isSaved = false,
  onSave,
  onShare,
}: InternshipCardProps) {
  const router = useRouter();

  const handleNavigate = () => {
    router.push(`/internships/${id}`);
  };

  const stop = (e: MouseEvent) => e.stopPropagation();

  return (
    <div
      onClick={handleNavigate}
      className="cursor-pointer rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-12 w-12 flex-shrink-0">
            <Image
              src={companyLogo}
              alt={companyName}
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-[#1f1f1f]">
              {companyName}
            </span>
            <span className="text-[15px] text-gray-500">
              {location} • Cambodia
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              stop(e);
              onSave?.(id);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
          >
            <BookmarkIcon filled={isSaved} />
          </button>

          <button
            onClick={(e) => {
              stop(e);
              onShare?.(id);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
          >
            <ShareIcon />
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="mt-6">
        <h3 className="text-2xl font-bold text-[#1f1f1f]">
          {title}
        </h3>
      </div>

      {/* Description */}
      <p className="mt-3 text-[15px] leading-relaxed text-gray-600">
        {description}
      </p>

      {/* Tags */}
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span
            key={i}
            className={`rounded-md px-3 py-1.5 text-[14px] font-medium ${
              tag.variant === "green"
                ? "bg-[#e6f6ec] text-[#008a32]"
                : "bg-[#f1f3f4] text-[#3c4043]"
            }`}
          >
            {tag.label}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-5 text-gray-500">
          <span className="flex items-center gap-2 text-[15px]">
            <ClockIcon />
            {postedAt}
          </span>
          <span className="flex items-center gap-2 text-[15px]">
            <EyeIcon />
            {views} views
          </span>
        </div>

        <Link
          href={applyUrl}
          onClick={stop}
          className="rounded-lg bg-[#c53f11] px-6 py-2.5 text-base font-bold text-white hover:opacity-90"
        >
          Apply now
        </Link>
      </div>
    </div>
  );
}