"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const settingsTabs = [
  { href: "/settings/my-profile", label: "My profile" },
  { href: "/settings/security", label: "Security" },
  { href: "/settings/applications", label: "Applications", badge: "2" },
  { href: "/settings/saved-internships", label: "Saved internships" },
  { href: "/settings/notifications", label: "Notifications", badge: "4" },
];

export function SettingsTabs() {
  const pathname = usePathname();

  return (
    <div className="mt-8 flex flex-wrap items-center gap-6 border-b border-[var(--border)]">
      {settingsTabs.map((tab) => {
        const isActive = pathname === tab.href;

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`inline-flex items-center gap-2 border-b-2 px-1 pb-5 text-[15px] font-semibold ${
              isActive
                ? "border-[var(--brand)] text-[var(--brand)]"
                : "border-transparent text-[#747d8b]"
            }`}
          >
            {tab.label}
            {tab.badge ? (
              <span
                className={`rounded-[6px] px-2 py-1 text-[13px] ${
                  isActive ? "bg-[#ffe1be]" : "bg-[#f1f2f4]"
                }`}
              >
                {tab.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </div>
  );
}
