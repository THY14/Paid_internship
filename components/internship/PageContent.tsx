"use client";

import { useState } from "react";
import Tabs from "@/components/internship/Tabs";
import Sidebar from "@/components/internship/Sidebar";

export default function PageClient({ job }: { job: any }) {
  const [activeTab, setActiveTab] = useState(0);

  const showSidebar = activeTab !== 2;

  return (
    <main className="min-h-screen bg-[#f9fafb]">

      {/* HEADER */}
      <div className="h-[170px] bg-[#f25c05]" />

      <div className="mx-auto max-w-6xl px-4">

        {/* LOGO */}
        <div className="-mt-16 mb-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-white shadow-md">
            <img
              src={job.companyLogo}
              alt={job.companyName}
              className="h-12 object-contain"
            />
          </div>
        </div>

        {/* TITLE SECTION (UNCHANGED UI) */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">
              {job.companyName}
            </p>

            <h1 className="text-2xl font-semibold text-gray-900">
              {job.title}
            </h1>

            {/* TAGS */}
            <div className="mt-3 flex flex-wrap gap-2">
              {job.tags.map((tag: any, i: number) => (
                <span
                  key={i}
                  className={`rounded-md px-2 py-1 text-xs ${
                    tag.variant === "green"
                      ? "bg-[#e7f6ec] text-[#0a8a3a]"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-3">
            <button className="rounded-md border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
              Save
            </button>
            <button className="rounded-md border px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
              Share
            </button>
          </div>
        </div>

        {/* TABS */}
        <div className="mt-10">
          <Tabs job={job} onTabChange={setActiveTab} />
        </div>

        {/* CONTENT GRID */}
        <div
          className={`mt-10 grid grid-cols-1 gap-8 ${
            showSidebar ? "lg:grid-cols-[2fr_1fr]" : "lg:grid-cols-1"
          }`}
        >

          {/* LEFT CONTENT */}
          <div />

          {/* SIDEBAR (HIDDEN ONLY ON LAST TAB) */}
          {showSidebar && <Sidebar job={job} />}

        </div>

      </div>
    </main>
  );
}