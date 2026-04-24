// app/career-tips/page.tsx

"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import CareerTipCard from "@/components/CareerTipCard";

// 
// Data
//

const tips = [
  {
    image: "/carare/carare_img.jpg",
    title:
      "How to prepare for an interview and stand out with confidence.",
    description:
      "A practical guide to help you prepare effectively, communicate clearly, and make a strong impression in any interview.",
    category: "Interview Tips",
    readTime: "8 mins read",
  },

  {
    image: "/carare/carare_img1.jpg",
    title:
      "Build a strong CV that catches recruiter attention instantly.",
    description:
      "Learn how to structure your CV professionally and highlight your strengths effectively.",
    category: "Resume Tips",
    readTime: "6 mins read",
  },

  {
    image: "/carare/carare_img.jpg",
    title:
      "Top communication skills employers look for in interns.",
    description:
      "Discover the soft skills that help candidates stand out during recruitment.",
    category: "Career Growth",
    readTime: "5 mins read",
  },

  {
    image: "/carare/carare_img1.jpg",
    title:
      "How to write professional emails during internships.",
    description:
      "Understand professional communication etiquette inside modern workplaces.",
    category: "Workplace Tips",
    readTime: "4 mins read",
  },

  {
    image: "/carare/carare_img.jpg",
    title:
      "Best ways to improve your LinkedIn profile for recruiters.",
    description:
      "Simple improvements that can help recruiters notice your profile faster.",
    category: "LinkedIn Tips",
    readTime: "7 mins read",
  },

  {
    image: "/carare/carare_img1.jpg",
    title:
      "How to manage internship stress and stay productive.",
    description:
      "Balance work, learning, and communication while maintaining productivity.",
    category: "Productivity",
    readTime: "5 mins read",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function CareerTipsPage() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] =
    useState(4);

  // ───────────────── Filter ─────────────────

  const filteredTips = useMemo(() => {
    return tips.filter((tip) =>
      tip.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  const visibleTips = filteredTips.slice(
    0,
    visibleCount
  );

  return (
    <main className="min-h-screen bg-[#f7f7f7]">
      {/* ───────────────── Hero Section ───────────────── */}

      <section className="bg-[#e8d8c1] px-4 py-20">
        <div className="mx-auto max-w-5xl text-center">
          {/* Label */}

          <p className="mb-4 text-sm font-semibold tracking-wide text-[#c53f11]">
            Our Career Tips
          </p>

          {/* Heading */}

          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.15] tracking-tight text-[#151515] md:text-5xl">
            Insight and Inspirations,
            <br />
            Explore Our Career Tips
          </h1>

          {/* Subtitle */}

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5f6368]">
            Learn how to prepare, apply, and succeed
            in every opportunity.
          </p>

          {/* Search */}

          <div className="mx-auto mt-10 flex max-w-2xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md">
            <div className="flex flex-1 items-center gap-3 px-5">
              <Search className="h-4 w-4 text-gray-400" />

              <input
                type="text"
                placeholder="Search for Career Tips..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="h-16 w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />
            </div>

            <button className="m-3 rounded-lg bg-[#c53f11] px-7 text-sm font-semibold text-white transition hover:bg-[#a7360f]">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* ───────────────── Tips Section ───────────────── */}

      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          {/* Header */}

          <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-[#1f1f1f] md:text-3xl">
                Fresh{" "}
                <span className="text-[#c53f11]">
                  Perspectives
                </span>{" "}
                From Our Career Tips
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Explore useful insights and practical
                guidance for your career journey.
              </p>
            </div>

            <button className="rounded-lg bg-[#fce8df] px-5 py-3 text-sm font-semibold text-[#c53f11] transition hover:bg-[#f5d8cb]">
              View all Tips
            </button>
          </div>

          {/* Cards */}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleTips.map((tip, index) => (
              <CareerTipCard
                key={index}
                image={tip.image}
                title={tip.title}
                description={tip.description}
                category={tip.category}
                readTime={tip.readTime}
                href="#"
              />
            ))}
          </div>

          {/* Load More */}

          {visibleCount < filteredTips.length && (
            <div className="mt-14 flex justify-center">
              <button
                onClick={() =>
                  setVisibleCount((prev) => prev + 2)
                }
                className="rounded-xl border border-[#c53f11] px-8 py-3 text-sm font-semibold text-[#c53f11] transition hover:bg-[#c53f11] hover:text-white"
              >
                Load More Tips
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}