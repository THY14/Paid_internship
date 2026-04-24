"use client";

import CompanyDetails from "./CompanyDetails";
import RecentOpportunities from "./RecentOpportunities";
import { useState } from "react";
import JobDescription from "./JobDescription";

type Props = {
  job: any;
  onTabChange?: (index: number) => void;
};

const TABS = ["Job description", "Company details", "Recent opportunities"];

export default function Tabs({ job, onTabChange }: Props) {
  const [active, setActive] = useState(0);

  const handleTabChange = (index: number) => {
    setActive(index);
    onTabChange?.(index); 
  };

  return (
    <div>

      {/* TAB HEADERS */}
      <div className="flex gap-6 border-b text-sm">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => handleTabChange(i)}
            className={`pb-3 transition ${
              active === i
                ? "border-b-2 border-black font-medium text-black"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      <div className="mt-6">
        {active === 0 && <JobDescription job={job} />}
        {active === 1 && <CompanyDetails job={job} />}
        {active === 2 && <RecentOpportunities job={job} />}
      </div>
    </div>
  );
}