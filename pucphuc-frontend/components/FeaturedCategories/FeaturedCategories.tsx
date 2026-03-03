"use client";

import React from "react";
import Link from "next/link";

interface Category {
  name: string;
  img: string;
  slug: string;
}

export default function FeaturedCategories() {
  const categories: Category[] = [
    { name: "Laptop", img: "/images/laptops.png", slug: "laptop" },
    { name: "Điện thoại", img: "/images/dien-thoai.png", slug: "dien-thoai" },
    { name: "Phụ kiện", img: "/images/phu-kien-laptop.png", slug: "phu-kien" },
    { name: "Xe máy - Ô tô", img: "/images/cam-laptop-mobile.png", slug: "xe-may-o-to" },
  ];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 5;
    const rotateY = ((x - centerX) / centerX) * -5; 
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.currentTarget.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <section className="mt-14 mx-3 lg:mx-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Danh mục nổi bật
        </h2>
        {/* <Link href="/san-pham" className="hidden sm:inline-block text-sm text-blue-600 font-semibold hover:underline">
          Xem tất cả →
        </Link> */}
      </div>

      {/* Categories */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto">
        {categories.map((item, i) => (
          <Link key={i} href={`/san-pham/${item.slug}`} className="group perspective">
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative bg-white border border-gray-100 rounded-3xl shadow-md
                         transition-all duration-500 ease-out cursor-pointer p-6 flex flex-col items-center justify-center text-center
                         hover:shadow-2xl active:translate-y-[1px] active:scale-[0.98]"
            >
              {/* Glow & background hover */}
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-tr from-blue-100/10 via-transparent to-blue-200/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg"></div>

              {/* Image */}
              <div className="relative w-28 h-28 flex items-center justify-center mb-6">
                <div className="relative bg-gradient-to-b from-gray-50 to-gray-100 rounded-full p-4 shadow-inner group-hover:shadow-lg group-hover:from-white transition-all duration-500">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-20 h-20 lg:w-28 lg:h-28 object-contain transform
                               group-hover:scale-110 group-hover:rotate-[3deg] transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  />
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-300/30 to-blue-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Name */}
              <p className="text-gray-900 font-semibold text-base group-hover:text-blue-600 transition-colors duration-300">
                {item.name}
              </p>

              {/* Animated line */}
              <span className="block w-0 group-hover:w-12 h-[2px] bg-blue-500 mt-2 rounded-full transition-all duration-500"></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
