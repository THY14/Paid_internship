"use client";

import { useMemo, useState } from "react";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { InternshipCard, InternshipTag } from "@/components/internship/internshipCard";
import { internships } from "@/lib/data";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type Internship = {
  id: number;
  companyLogo: string;
  companyName: string;
  location: string;
  title: string;
  description: string;
  tags: InternshipTag[];
  postedAt: string;
  views: number;
  applyUrl: string;
  category: string;
  jobType: string;
  mode: string;
  salary: string;
};

function FilterSection({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: string[];
  selected: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="border-b border-gray-100 pb-6">
      <h3 className="mb-4 text-sm font-semibold text-[#1f1f1f]">
        {title}
      </h3>

      <div className="space-y-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-3"
          >
            <input
              type="radio"
              checked={selected === option}
              onChange={() => onChange(option)}
              className="h-4 w-4 text-orange-600 focus:ring-orange-500"
            />

            <span className="text-sm text-gray-600">
              {option}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────────────────────

export default function InternshipPage() {
  const [job, setJob] = useState("");
  const [location, setLocation] = useState("");

  const [savedIds, setSavedIds] = useState<number[]>([]);

  const [category, setCategory] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [mode, setMode] = useState("All");
  const [salary, setSalary] = useState("All");

  const handleSearch = () => {
    console.log({
      job,
      location,
    });
  };

  const filteredInternships = useMemo(() => {
    return internships.filter((item) => {
      const matchesJob =
        item.title.toLowerCase().includes(job.toLowerCase()) ||
        item.companyName.toLowerCase().includes(job.toLowerCase());

      const matchesLocation =
        location === "" ||
        item.location
          .toLowerCase()
          .includes(location.toLowerCase());

      const matchesCategory =
        category === "All" ||
        item.category === category;

      const matchesJobType =
        jobType === "All" ||
        item.jobType === jobType;

      const matchesMode =
        mode === "All" ||
        item.mode === mode;

      const matchesSalary =
        salary === "All" ||
        item.salary === salary;

      return (
        matchesJob &&
        matchesLocation &&
        matchesCategory &&
        matchesJobType &&
        matchesMode &&
        matchesSalary
      );
    });
  }, [
    job,
    location,
    category,
    jobType,
    mode,
    salary,
  ]);

  const handleSave = (id: string | number) => {
    setSavedIds((prev) =>
      prev.includes(Number(id))
        ? prev.filter((item) => item !== Number(id))
        : [...prev, Number(id)]
    );
  };

  const handleShare = async (id: string | number) => {
    const url = `${window.location.origin}/internship/${id}`;

    try {
      await navigator.clipboard.writeText(url);
      alert("Link copied!");
    } catch {
      alert("Failed to copy link");
    }
  };

  return (
    <main className="min-h-screen bg-[#fafafa]">
      {/* ───────────────── Hero Section ───────────────── */}

      <section className="bg-[#e6d3b8] px-4 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-2 text-sm font-medium text-orange-600">
            Internships
          </p>

          <h1 className="mb-3 text-4xl font-semibold text-gray-900">
            Find Internships That Fit You
          </h1>

          <p className="mb-8 text-gray-600">
            Browse opportunities that match your skills
            and goals.
          </p>

          {/* Search Bar */}

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md">
            <div className="flex flex-col md:flex-row">
              {/* Job Search */}

              <div className="flex flex-1 items-center gap-3 border-b border-gray-200 px-5 py-4 md:border-b-0 md:border-r">
                <Search className="h-4 w-4 text-gray-400" />

                <input
                  type="text"
                  placeholder="Job title or company"
                  value={job}
                  onChange={(e) => setJob(e.target.value)}
                  className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />
              </div>

              {/* Location */}

              <div className="flex flex-1 items-center gap-3 border-b border-gray-200 px-5 py-4 md:border-b-0 md:border-r">
                <MapPin className="h-4 w-4 text-gray-400" />

                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) =>
                    setLocation(e.target.value)
                  }
                  className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
                />

                <ChevronDown className="h-4 w-4 text-gray-400" />
              </div>

              {/* Search Button */}

              <button
                onClick={handleSearch}
                className="bg-[#c53f11] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#a7350e]"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────── Listing Section ───────────────── */}

      <section className="px-4 py-10">
        <div className="mx-auto max-w-[1450px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
            <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-6">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#1f1f1f]">
                  Filters
                </h2>

                <button
                  onClick={() => {
                    setCategory("All");
                    setJobType("All");
                    setMode("All");
                    setSalary("All");
                  }}
                  className="text-sm font-medium text-orange-600 hover:underline"
                >
                  Reset
                </button>
              </div>

              <div className="space-y-7">
                <FilterSection
                  title="Categories"
                  selected={category}
                  onChange={setCategory}
                  options={[
                    "All",
                    "Design",
                    "Development",
                    "Business",
                    "Data",
                  ]}
                />

                <FilterSection
                  title="Job Type"
                  selected={jobType}
                  onChange={setJobType}
                  options={[
                    "All",
                    "Full-time",
                    "Part-time",
                  ]}
                />

                <FilterSection
                  title="Mode"
                  selected={mode}
                  onChange={setMode}
                  options={[
                    "All",
                    "Remote",
                    "Hybrid",
                    "On-site",
                  ]}
                />

                <FilterSection
                  title="Salary"
                  selected={salary}
                  onChange={setSalary}
                  options={[
                    "All",
                    "$200+",
                    "$300+",
                    "$400+",
                    "$500+",
                    "$600+",
                  ]}
                />
              </div>
            </aside>

            <div>

              <div className="mb-6 flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  Showing results (
                  {filteredInternships.length})
                </p>

                <select className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 outline-none">
                  <option>Sort: Newest</option>
                  <option>Sort: Oldest</option>
                </select>
              </div>

              {/* Cards */}

              <div className="space-y-5">
                {filteredInternships.map((job) => (
                  <InternshipCard
                    key={job.id}
                    id={job.id}
                    companyLogo={job.companyLogo}
                    companyName={job.companyName}
                    location={job.location}
                    title={job.title}
                    description={job.description}
                    tags={job.tags}
                    postedAt={job.postedAt}
                    views={job.views}
                    applyUrl={job.applyUrl}
                    isSaved={savedIds.includes(job.id)}
                    onSave={handleSave}
                    onShare={handleShare}
                  />
                ))}
              </div>

              {/* //pagination */}
              <div className="mt-14 border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between">
                  
                  {/* Previous */}

                  <button
                    className="flex items-center gap-2 text-gray-600 transition hover:text-black"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M15 18l-6-6 6-6" />
                    </svg>

                    <span className="text-[15px] font-medium">
                      Previous
                    </span>
                  </button>

                  {/* Page Numbers */}

                  <div className="flex items-center gap-3">
                    {[1, 2, 3].map((page) => (
                      <button
                        key={page}
                        onClick={() => console.log("Go to page", page)}
                        className={`flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-medium transition ${
                          page === 1
                            ? "bg-[#f3dfc7] text-[#c53f11]"
                            : "text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    <span className="px-1 text-gray-400">...</span>

                    {[8, 9, 10].map((page) => (
                      <button
                        key={page}
                        onClick={() => console.log("Go to page", page)}
                        className="flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-medium text-gray-600 transition hover:bg-gray-100"
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  {/* Next */}

                  <button
                    className="flex items-center gap-2 text-gray-600 transition hover:text-black"
                  >
                    <span className="text-[15px] font-medium">
                      Next
                    </span>

                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}