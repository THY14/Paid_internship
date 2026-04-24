"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { useState } from "react";

export function ContactUsPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // basic validation
    if (!form.name || !form.email || !form.message) {
      alert("Please fill all required fields.");
      return;
    }

    console.log("Form submitted:", form);

    alert("Message sent successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-[#f5f5f7] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-[1100px] bg-white rounded-2xl shadow-md p-10 grid md:grid-cols-2 gap-10">

        {/* LEFT SIDE */}
        <div>
          <h2 className="text-[28px] font-semibold text-gray-900">
            Let’s Get In Touch.
          </h2>

          <p className="mt-4 text-gray-500 text-[15px] leading-relaxed max-w-[420px]">
            Email, call, or complete the form to learn how PaidInternship can
            solve your messaging problem.
          </p>

          <div className="mt-8 space-y-6">

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-100 rounded-lg">
                <Mail size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Email address</p>
                <p className="text-sm font-medium text-gray-900">
                  info@paidinternship.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-100 rounded-lg">
                <Phone size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Contact number</p>
                <p className="text-sm font-medium text-gray-900">
                  +855 17 789 501
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-100 rounded-lg">
                <MapPin size={18} className="text-gray-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="text-sm font-medium text-gray-900">
                  2nd Bridge Prek Leap, N6A, Phnom Penh, Cambodia
                </p>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="mt-10 flex gap-3">
            {[FaFacebookF, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <div
                key={i}
                className="w-10 h-10 flex items-center justify-center border rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer transition"
              >
                <Icon size={16} />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="text-sm text-gray-600">Full name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                type="text"
                placeholder="Full name"
                className="mt-1 w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Email *</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="you@company.com"
                className="mt-1 w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Phone number</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="text"
                placeholder="CAM +855 00 000 000"
                className="mt-1 w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Message *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Write your message..."
                className="mt-1 w-full rounded-lg border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#c2410c] hover:bg-[#9a3412] text-white font-medium py-3 rounded-lg transition"
            >
              Submit Form
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}