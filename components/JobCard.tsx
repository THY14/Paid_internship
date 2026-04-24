import { CompanyMark } from "@/components/CompanyMark";
import { ClockIcon, EyeIcon, ShareIcon, StarIcon } from "@/components/Icons";
import type { Internship } from "@/data/internships";

export function JobCard({
  internship,
  compact = false,
}: {
  internship: Internship;
  compact?: boolean;
}) {
  return (
    <article className="rounded-[16px] border border-[var(--border)] bg-white p-8 shadow-[var(--shadow-card)]">
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-start gap-4">
          <CompanyMark company={internship.company} />
          <div>
            <h3 className="text-[18px] font-semibold text-[var(--heading)]">
              {internship.company}
            </h3>
            <p className="mt-1 text-[15px] text-[var(--text-muted)]">
              {internship.location}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            className={`flex h-12 w-12 items-center justify-center rounded-[10px] border ${
              internship.saved
                ? "border-[#ffd09a] bg-[#ffd7ab]"
                : "border-[var(--border-strong)] bg-white"
            } text-[#545b67]`}
            aria-label="Save internship"
          >
            <StarIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-white text-[#545b67]"
            aria-label="Share internship"
          >
            <ShareIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <h4 className="text-[25px] font-semibold leading-none text-[var(--heading)]">
            {internship.title}
          </h4>
          {internship.urgent ? (
            <span className="rounded-[6px] bg-[#fff0ea] px-2 py-1 text-[14px] text-[#d24512]">
              Urgent
            </span>
          ) : null}
        </div>
        <p className="mt-5 max-w-[560px] text-[16px] leading-8 text-[var(--text-muted)]">
          {internship.description}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Tag tone="success">{internship.allowance}</Tag>
        <Tag>{internship.positions}</Tag>
        <Tag>{internship.employmentType}</Tag>
        <Tag>{internship.duration}</Tag>
        <Tag>{internship.mode}</Tag>
      </div>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-[15px] text-[var(--text-muted)]">
          <span className="flex items-center gap-2">
            <ClockIcon className="h-5 w-5" />
            {internship.postedAt}
          </span>
          <span className="flex items-center gap-2">
            <EyeIcon className="h-5 w-5" />
            {internship.views}
          </span>
        </div>

        <button
          type="button"
          className={`rounded-[10px] px-6 py-3 text-[15px] font-semibold text-white ${
            compact ? "bg-[#ffb865]" : "bg-[var(--brand)]"
          }`}
        >
          {internship.cta}
        </button>
      </div>
    </article>
  );
}

function Tag({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "success";
}) {
  return (
    <span
      className={`rounded-[6px] px-3 py-2 text-[14px] leading-none ${
        tone === "success"
          ? "bg-[var(--success-bg)] text-[var(--success-text)]"
          : "bg-[#f3f4f6] text-[#505764]"
      }`}
    >
      {children}
    </span>
  );
}
