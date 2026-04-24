"use client";

import React, { useState } from "react";
import Link from "next/link";
import AuthSidebar from "@/components/AuthSIdebar";
import InputField from "@/components/InputField";
import GoogleButton from "@/components/GoogleButton";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Valid email is required";
    if (password.length < 8) errs.password = "Password must be at least 8 characters";
    if (!agreed) errs.agreed = "You must accept the terms";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    alert("Account created! (Backend integration pending)");
  }

  return (
    <div className="flex min-h-screen">
      <AuthSidebar />
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-[400px]">
          <div className="mb-2 block">
            <span className="font-semibold text-base" style={{ color: "#E8470A" }}>
              PaidInternship
            </span>
          </div>
          <div className="mb-6 animate-fade-up delay-1">
            <h1 className="text-[28px] font-bold text-gray-900 leading-tight mb-1">
              Join Us Now
            </h1>
            <p className="text-sm text-gray-500">Enter your credentials access to your account</p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name */}
            <div className="animate-fade-up delay-2">
              <InputField
                label="Name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
            </div>
            {/* Email */}
            <div className="animate-fade-up delay-3">
              <InputField
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
            {/* Password */}
            <div className="animate-fade-up delay-4">
              <InputField
                label="Create password"
                isPassword
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              {/* Strength hint */}
              {password.length > 0 && (
                <div className="mt-2 flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-1 flex-1 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor:
                          password.length >= i * 3
                            ? i <= 1 ? "#EF4444" : i === 2 ? "#F59E0B" : "#22C55E"
                            : "#E5E7EB",
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            {/* Terms */}
            <div className="animate-fade-up delay-5">
              <label className="flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-3.5 h-3.5 mt-0.5 rounded border-gray-300 flex-shrink-0"
                  style={{ accentColor: "#E8470A" }}
                />
                <span className="text-xs text-gray-600 leading-relaxed">
                  I agree to the{" "}
                  <Link href="/terms" className="font-medium underline" style={{ color: "#E8470A" }}>
                    Terms
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="font-medium underline" style={{ color: "#E8470A" }}>
                    Privacy Policy
                  </Link>
                </span>
              </label>
              {errors.agreed && <p className="text-xs text-red-500 mt-1">{errors.agreed}</p>}
            </div>
            {/* Submit */}
            <div className="animate-fade-up delay-5">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 rounded-lg text-white text-sm font-semibold transition-all duration-200 active:scale-[0.99] disabled:opacity-70"
                style={{ backgroundColor: "#E8470A" }}
                onMouseEnter={(e) => { if (!isLoading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#C93D08"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#E8470A"; }}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating account…
                  </span>
                ) : "Get Started"}
              </button>
            </div>
            <div className="animate-fade-up delay-6">
              <GoogleButton label="Join with Google" />
            </div>
          </form>
          <p className="text-center text-xs text-gray-500 mt-6 animate-fade-up delay-6">
            Already have an account?{" "}
            <Link href="/" className="font-semibold" style={{ color: "#E8470A" }}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
