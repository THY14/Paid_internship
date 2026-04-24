import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f9fafb] pt-20 pb-20">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />

      <img
        src="/decor/hero-line.png" 
        alt="decor"
        className="pointer-events-none absolute inset-0 h-70 w-120  "
      />

      <div className="relative mx-auto max-w-[1100px] px-6 py-24 text-center">
        {/* Top text */}
        <p className="mb-6 text-sm font-semibold text-orange-500">
          ⚡ Your Internship Becomes Easier to Find
        </p>

        {/* Heading */}
        <h1 className="text-[44px] font-semibold leading-tight tracking-tight text-gray-900 md:text-[64px]">
          Discover The Right{" "}
          <span className="relative inline-block px-2">
            <span className="relative z-10 text-orange-600">
              Internship
            </span>
            <span className="absolute inset-0 rounded-md border-2 border-orange-500"></span>
          </span>{" "}
          For You
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-[600px] text-lg text-gray-500">
          We connect ambitious students with paid internships at companies
          that are actually worth your time.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link href="/profile">
            <button className="rounded-md bg-orange-600 px-6 py-3 font-medium text-white hover:bg-orange-700 transition">
              Set up your Profile
            </button>
          </Link>

          <Link href="/internships">
            <button className="rounded-md border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 hover:bg-gray-100 transition">
              Find Internships
            </button>
          </Link>
        </div>
        
      </div>
      <img
        src="/decor/hero-line1.png" 
        alt="decor"
        className="pointer-events-none absolute -right-0.5 h-80 w-130  bottom-0 "
      />
      
    </section>
  );
}