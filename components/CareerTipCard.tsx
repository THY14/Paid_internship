// components/CareerTipCard.tsx

"use client";

import Image from "next/image";
import Link from "next/link";

export type CareerTipCardProps = {
  image: string;
  title: string;
  description: string;
  category?: string;
  readTime?: string;
  href?: string;
};

export default function CareerTipCard({
  image,
  title,
  description,
  category = "Interview Tips",
  readTime = "8 mins read",
  href = "#",
}: CareerTipCardProps) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image */}

      <div className="relative h-[220px] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}

      <div className="p-5">
        {/* Tags */}

        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-md bg-[#fce8df] px-3 py-1 text-xs font-medium text-[#c53f11]">
            {category}
          </span>

          <span className="rounded-md bg-[#f3f4f6] px-3 py-1 text-xs text-gray-500">
            {readTime}
          </span>
        </div>

        {/* Title */}

        <h3 className="mb-3 text-xl font-semibold leading-snug text-[#1f1f1f] transition group-hover:text-[#c53f11]">
          {title}
        </h3>

        {/* Description */}

        <p className="text-sm leading-7 text-[#6b7280]">
          {description}
        </p>

        {/* Read More */}

        {/* <div className="mt-5">
          <span className="text-sm font-semibold text-[#c53f11]">
            Read More →
          </span>
        </div> */}
      </div>
    </Link>
  );
}