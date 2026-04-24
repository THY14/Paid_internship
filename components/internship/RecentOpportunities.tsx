"use client";

import { useMemo, useState } from "react";
import { internships } from "@/lib/data";
import { InternshipCard } from "@/components/internship/internshipCard";

type Props = {
  job: any;
};

const ITEMS_PER_PAGE = 6;

export default function RecentOpportunities({ job }: Props) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // search
const filtered = useMemo(() => {
  return internships.filter((item) => {
    const isCurrentJob = item.id === job.id;
    const sharedTags = item.tags.some((tag: any) =>
      job.tags.some((t: any) => t.label === tag.label)
    );
    const titleMatch =
      item.title.toLowerCase().includes(job.title.toLowerCase()) ||
      job.title.toLowerCase().includes(item.title.toLowerCase());

    return !isCurrentJob && (sharedTags || titleMatch);
  });
}, [job]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const paginated = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, page]);

  return (
    <div>

      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent opportunities
        </h2>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1); // reset page
          }}
          className="w-64 rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none focus:border-black"
        />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 w-full">
        {paginated.map((item) => (
            <InternshipCard
            key={item.id}
            id={item.id}
            companyLogo={item.companyLogo}
            companyName={item.companyName}
            location={item.location}
            title={item.title}
            description={item.description}
            tags={item.tags}
            postedAt={item.postedAt}
            views={item.views}
            applyUrl={item.applyUrl}
            />
        ))}
        </div>
      {/* EMPTY STATE */}
      {paginated.length === 0 && (
        <div className="mt-10 text-center text-gray-500">
          No results found.
        </div>
      )}

      {/* PAGINATION */}
      <div className="mt-14 border-t border-gray-200 pt-6">
        <div className="flex items-center justify-between">

          {/* PREVIOUS */}
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-2 text-gray-600 transition hover:text-black disabled:opacity-40"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span className="text-[15px] font-medium">Previous</span>
          </button>

          {/* PAGE NUMBERS */}
          <div className="flex items-center gap-3">
            {Array.from({ length: totalPages }).slice(0, 3).map((_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-medium transition ${
                    page === pageNum
                      ? "bg-[#f3dfc7] text-[#c53f11]"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            {totalPages > 6 && (
              <span className="px-1 text-gray-400">...</span>
            )}

            {Array.from({ length: totalPages })
              .slice(-3)
              .map((_, i) => {
                const pageNum = totalPages - 2 + i;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className="flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-medium text-gray-600 transition hover:bg-gray-100"
                  >
                    {pageNum}
                  </button>
                );
              })}
          </div>

          {/* NEXT */}
          <button
            disabled={page === totalPages}
            onClick={() =>
              setPage((p) => Math.min(totalPages, p + 1))
            }
            className="flex items-center gap-2 text-gray-600 transition hover:text-black disabled:opacity-40"
          >
            <span className="text-[15px] font-medium">Next</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}