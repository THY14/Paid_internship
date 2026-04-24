export function MissionVision() {
  return (
    <section className="bg-[#f6f7f9] py-20">
      <div className="mx-auto max-w-[1100px] px-6">
        {/* Top content */}
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          {/* Left heading */}
          <h2 className="text-[28px] font-semibold leading-snug text-gray-900 md:text-[34px]">
            We get it.{" "}
            <span className="text-orange-600">
              Finding a Paid Internship is Hard.
            </span>
          </h2>

          {/* Right paragraph */}
          <p className="text-[15px] leading-7 text-gray-500">
            We built PaidInternship because we’ve been there — hours of
            searching, endless applications, and roles that don’t even pay.
            We’re here to change that. One paid internship at a time.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* Mission Card */}
          <div className="rounded-xl bg-[#e8d5bd] p-8 pt-20 pb-20">
            <p className="text-sm font-semibold text-orange-700">
              Our mission
            </p>
            <p className="mt-4 text-sm leading-6 text-gray-700">
             To bridge the gap between ambitious students and companies that value their potential — by making paid internships accessible, transparent, and easy to apply for.
            </p>
          </div>

          {/* Vision Card */}
          <div className="rounded-xl bg-black p-8 text-white relative overflow-hidden pt-20 pb-20">
            {/* Optional subtle pattern/overlay */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,#ffffff22,transparent)]" />

            <p className="relative text-sm font-semibold">
              Our vision
            </p>
            <p className="relative mt-4 text-sm leading-6 text-gray-300">
              To become the go-to career launchpad for every student in
              Cambodia — and beyond — where no talented graduate has to
              settle for an unpaid opportunity or miss out simply because
              they didn’t know where to look.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}