"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqData: FAQItem[] = [
  {
    question: "Lorem ipsum dolor sit amet",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Sagittis tempor mattis egestas sed mattis magna a morbi in. Nisi vitae enim semper dignissim. Semper fames feugiat ac egestas habitant sem sit pharetra massa.",
  },
  {
    question: "Lorem ipsum dolor sit amet consectetur. Massa in.",
    answer: "Hidden content example.",
  },
  {
    question: "Lorem ipsum dolor sit amet consectetur. Massa in.",
    answer: "Hidden content example.",
  },
  {
    question: "Lorem ipsum dolor sit amet consectetur. Massa in.",
    answer: "Hidden content example.",
  },
  {
    question: "Lorem ipsum dolor sit amet consectetur. Massa in.",
    answer: "Hidden content example.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative bg-[#f5f5f5] py-20 px-4">
      <img
        src="/decor/hero-line2.png"
        alt="decor"
        className="absolute left-0 top-10 w-110 h-85 "
      />

      <div className="max-w-2xl mx-auto text-center">
        <p className="text-orange-500 text-sm font-semibold mb-2">FAQ</p>

        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Frequently Asked Questions
        </h2>

        <p className="text-gray-500 mb-10">
          Everything you need to know before you get started.
        </p>

        <div className="space-y-4 text-left">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-xl border border-gray-200 bg-white shadow-sm transition-all`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-gray-800">
                    {item.question}
                  </span>

                  {isOpen ? (
                    <ChevronUp className="text-orange-500 w-5 h-5" />
                  ) : (
                    <ChevronDown className="text-orange-500 w-5 h-5" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}