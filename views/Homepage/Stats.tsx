const stats = [
  { value: "500+", label: "Active Internships" },
  { value: "120+", label: "Partner Companies" },
  { value: "2,400+", label: "Students Placed" },
  { value: "100%", label: "Paid Positions" },
];

export function Stats() {
  return (
    <section className="border-y border-[var(--border)] bg-white">
      <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-[40px] font-semibold tracking-[-0.02em] text-[var(--brand)]">
                {stat.value}
              </p>
              <p className="mt-1 text-[15px] text-[var(--text-muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}