const companyStyles: Record<string, string> = {
  google:
    "bg-[conic-gradient(from_180deg,#34a853_0_25%,#4285f4_25_50%,#fbbc05_50_75%,#ea4335_75_100%)]",
  "googleinc.":
    "bg-[conic-gradient(from_180deg,#34a853_0_25%,#4285f4_25_50%,#fbbc05_50_75%,#ea4335_75_100%)]",
  facebook: "bg-[#1877f2]",
};

export function CompanyMark({ company }: { company: string }) {
  const key = company.toLowerCase().replace(/\s+/g, "");
  const bg = companyStyles[key] ?? "bg-[var(--brand)]";

  return (
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full ${bg} text-[26px] font-bold text-white`}
    >
      {company.toLowerCase().includes("google") ? "G" : company.charAt(0)}
    </div>
  );
}
