"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/internships", label: "Internships" },
  { href: "/career-tips", label: "Career Tips" },
  { href: "/contact-us", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();

  // The specific orange color from your image
  const brandOrange = "#bc4b18";

  return (
    <header className="border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-5 lg:px-10">
        
        {/* Logo */}
        <Link 
          href="/" 
          className="text-[24px] font-bold" 
          style={{ color: brandOrange }}
        >
          PaidInternship
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-10 text-[15px] font-medium text-[#5c6472] md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-black"
                style={{ color: isActive ? brandOrange : undefined }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-8">
          <Link 
            href="/login" 
            className="text-[15px] font-medium text-[#5c6472] transition-colors hover:text-black"
          >
            Log In
          </Link>
          <Link
            href="/join"
            className="rounded-[8px] px-7 py-2.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: brandOrange }}
          >
            Join Us
          </Link>
        </div>

      </div>
    </header>
  );
}