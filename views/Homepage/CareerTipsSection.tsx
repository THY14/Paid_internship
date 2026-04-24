"use client";

import Image from "next/image";

type Card = {
  image: string;
  title: string;
  description: string;
};

const cards: Card[] = [
  {
    image: "/carare/carare_img.jpg", 
    title:
      "How to prepare for an interview and stand out with confidence.",
    description:
      "A practical guide to help you prepare effectively, communicate clearly, and make a strong impression in any interview.",
  },
  {
    image: "/carare/carare_img1.jpg", 
    title:
      "How to prepare for an interview and stand out with confidence.",
    description:
      "A practical guide to help you prepare effectively, communicate clearly, and make a strong impression in any interview.",
  },
];

export default function CareerTipsSection() {
  return (
    <section className="bg-[#f3f3f3] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
            Fresh{" "}
            <span className="text-orange-500">Perspectives</span> From Our
            Career Tips
          </h2>

          <button className="bg-orange-100 text-orange-600 text-sm px-4 py-2 rounded-md hover:bg-orange-200 transition">
            View all Tips
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="relative w-full h-52">
                <Image
                  src={card.image}
                  alt="career"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded">
                    Interview tip
                  </span>
                  <span className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded">
                    8 mins read
                  </span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}