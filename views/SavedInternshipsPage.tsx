import { JobCard } from "@/components/JobCard";
import { savedInternships } from "@/data/internships";
import { SearchInput } from "@/components/SearchInput";

export function SavedInternshipsPage() {
  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[22px] font-semibold text-[var(--heading)]">
            Saved internships
          </h2>
          <p className="mt-2 text-[16px] text-[var(--text-muted)]">
            Internships you&apos;ve bookmarked, ready when you are.
          </p>
        </div>
        <SearchInput />
      </div>

      <div className="mt-7 grid gap-5 xl:grid-cols-2">
        {savedInternships.map((internship) => (
          <JobCard key={internship.id} internship={internship} />
        ))}
      </div>
    </div>
  );
}
