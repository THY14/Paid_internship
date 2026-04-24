import {
  DollarSign,
  Building2,
  Zap,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    title: "Only Paid. Always.",
    desc: "No unpaid traps. Every internship on PaidInternship is paid — so your time, skills, and effort are always valued from day one.",
    icon: DollarSign,
  },
  {
    title: "Real Companies. Real Opportunities.",
    desc: "We only feature verified, well-known companies — so you spend less time second-guessing and more time applying with confidence.",
    icon: Building2,
  },
  {
    title: "Apply in Minutes.",
    desc: "No complicated sign-ups or lengthy processes. Browse internships that match your skills and apply fast — right from the platform.",
    icon: Zap,
  },
  {
    title: "Built for Students and Fresh Graduate.",
    desc: "PaidInternship is designed specifically for students and fresh graduates — not seasoned professionals.",
    icon: GraduationCap,
  },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#f5f6f8] py-24">
      <img
        src="/decor/roket.png" 
        alt="decor"
        className="pointer-events-none absolute inset-0 h-70 w-full opacity-90 top-1/3"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 text-center">
        {/* Title */}
        <h2 className="text-[32px] font-semibold text-gray-900 md:text-[40px]">
          Why{" "}
          <span className="text-orange-600">
            PaidInternship Works
          </span>{" "}
          For You
        </h2>

        <p className="mt-4 text-gray-500">
          Everything you need to find and apply to paid internships—without the stress.
        </p>

        {/* Cards */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={i}
                className={`rounded-xl bg-white p-6 shadow-md
                  ${i === 1 ? "mt-10" : ""}
                  ${i === 2 ? "mt-4" : ""}
                `}
              >
                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-[16px] font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}