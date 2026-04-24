"use client";

import React, { useState } from "react";
import Link from "next/link";
import AuthSidebar from "@/components/AuthSIdebar";
import InputField from "@/components/InputField";
import GoogleButton from "@/components/GoogleButton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    alert("Login submitted! (Backend integration pending)");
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
              Access Account
            </h1>
            <p className="text-sm text-gray-500">Welcome back! Please enter your details.</p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="animate-fade-up delay-2">
              <InputField
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="animate-fade-up delay-3">
              <InputField
                label="Password"
                isPassword
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <div className="flex items-center justify-between animate-fade-up delay-4">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-gray-300"
                  style={{ accentColor: "#E8470A" }}
                />
                <span className="text-xs text-gray-600">Remember for 30 days</span>
              </label>
              <Link href="/forgot-password" className="text-xs font-medium" style={{ color: "#E8470A" }}>
                Forgot password
              </Link>
            </div>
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
                    Signing in…
                  </span>
                ) : "Continue"}
              </button>
            </div>
            <div className="animate-fade-up delay-6">
              <GoogleButton label="Sign in with Google" />
            </div>
          </form>
          <p className="text-center text-xs text-gray-500 mt-6 animate-fade-up delay-6">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold" style={{ color: "#E8470A" }}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
