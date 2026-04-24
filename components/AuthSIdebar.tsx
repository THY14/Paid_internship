"use client";

import React from "react";

export default function AuthSidebar() {
  return (
    <div
      className="hidden lg:flex flex-col justify-between w-[42%] min-h-screen p-10 relative overflow-hidden"
      style={{ backgroundColor: "#E8470A" }}
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, white 1px, transparent 1px),
            radial-gradient(circle at 80% 80%, white 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Top left logo */}
      <div className="relative z-10">
        <span className="text-white font-semibold text-lg tracking-tight">
          PaidInternship
        </span>
      </div>

      {/* Center testimonial */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <blockquote
          className="text-white text-2xl font-semibold leading-snug mb-8"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          We&apos;ve been using PaidInternship to find internships and can&apos;t
          imagine job hunting without it.
        </blockquote>

        {/* Avatar */}
        <div className="mb-3">
          <div
            className="w-14 h-14 rounded-full mx-auto overflow-hidden border-2 border-white/40"
            style={{ backgroundColor: "#f0e8e0" }}
          >
            {/* Placeholder avatar — swap with <Image> when backend is ready */}
            <svg
              viewBox="0 0 56 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              <rect width="56" height="56" fill="#f5ede6" />
              <circle cx="28" cy="21" r="10" fill="#d4a08a" />
              <path
                d="M8 52c0-11.046 8.954-20 20-20s20 8.954 20 20"
                fill="#d4a08a"
              />
            </svg>
          </div>
        </div>

        <p className="text-white font-semibold text-sm">William Muy Methy</p>
        <p className="text-white/70 text-xs mt-0.5">Software Engineer at CADT</p>

        {/* Stars */}
        <div className="flex gap-1 mt-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <svg
              key={i}
              className="w-4 h-4"
              viewBox="0 0 20 20"
              fill="#FACC15"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="relative z-10">
        <p className="text-white/50 text-xs">© 2026 PaidInternship</p>
      </div>
    </div>
  );
}
