"use client";

import React from "react";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default function TechNewsSection() {
  const news: NewsItem[] = [
    {
      id: 1,
      title: "5 Mẹo tối ưu hiệu suất laptop trong mùa thi",
      description:
        "Cách dọn dẹp hệ thống, nâng cấp ổ SSD và tăng tốc độ khởi động để laptop của bạn chạy mượt hơn.",
      image: "/images/laptop_kem_hieu_qua.png",
    },
    {
      id: 2,
      title: "So sánh MacBook Air M3 và Dell XPS 13 Plus",
      description:
        "Đánh giá chi tiết hai mẫu ultrabook hàng đầu, đâu là lựa chọn phù hợp cho dân công nghệ?",
      image: "/images/so-sanh.png",
    },
    {
      id: 3,
      title: "Cách bảo vệ điện thoại khi sạc qua đêm",
      description:
        "Chuyên gia khuyên rằng nên tránh điều này để kéo dài tuổi thọ pin và tránh rủi ro cháy nổ.",
      image: "/images/sac-pin-dien-thoai-qua-dem.png",
    },
  ];

  return (
    <section className="my-16 lg:mx-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Tin tức & Mẹo công nghệ
        </h2>
        <button className="hidden sm:inline-block text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-200">
          Xem thêm →
        </button>
      </div>

      {/* News Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {news.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden 
                       hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {/* Image with subtle hover zoom */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>

            {/* Read more link */}
            <div className="px-5 pb-5">
              <button className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                Đọc thêm
                <span className="text-blue-500 group-hover:translate-x-1 transition-transform duration-200">
                  →
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
