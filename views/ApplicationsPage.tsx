import { JobCard } from "@/components/JobCard";
import { appliedInternships, draftApplications } from "@/data/internships";

export function ApplicationsPage() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="text-[22px] font-semibold text-[var(--heading)]">
          Application draft
        </h2>
        <p className="mt-2 text-[16px] text-[var(--text-muted)]">
          Your unfinished applications, saved and ready to go.
        </p>
        <div className="mt-7 grid gap-5 xl:grid-cols-2">
          {draftApplications.map((internship) => (
            <JobCard key={internship.id} internship={internship} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-[22px] font-semibold text-[var(--heading)]">
          Your applied internships
        </h2>
        <p className="mt-2 text-[16px] text-[var(--text-muted)]">
          Track the status of every internship you&apos;ve applied to.
        </p>
        <div className="mt-7 grid gap-5 xl:grid-cols-2">
          {appliedInternships.slice(0, 6).map((internship, index) => (
            <JobCard
              key={internship.id}
              internship={internship}
              compact={index % 2 === 1}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
