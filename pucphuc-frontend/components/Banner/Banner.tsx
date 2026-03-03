"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

interface BannerItem {
  id: number;
  image: string;
  title: string;
}

export default function Banner() {
  // Fetch dữ liệu từ API
  const { data: banners = [], isLoading } = useQuery<BannerItem[]>({
    queryKey: ["banners"],
    queryFn: async () => {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/banners`);

      return res.data.map((b: BannerItem) => ({
        ...b,
        image: b.image.startsWith("http")
          ? b.image
          : `${process.env.NEXT_PUBLIC_API_URL}${b.image}`,
      }));
    },
  });

  if (isLoading) return <p>Đang tải banner...</p>;
  if (!banners.length) return <p>Chưa có banner nào</p>;

  return (
    <div className="relative group w-full mx-auto rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-b from-blue-50 to-white">
      {/* Swiper Banner */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        pagination={{
          clickable: true,
          el: ".swiper-pagination-custom",
          bulletClass: "swiper-pagination-bullet-custom",
          bulletActiveClass: "swiper-pagination-bullet-active-custom",
        }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className="w-full h-[220px] sm:h-[30vh] md:h-[300px] lg:h-[350px]"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative w-full h-[220px] sm:h-[30vh] md:h-[300px] lg:h-[350px] overflow-hidden">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover transform transition-transform duration-[4000ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
                decoding="async" // tăng hiệu năng render
                loading="lazy" // lazy load
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent p-4 md:p-6">
                <h2 className="text-white text-base sm:text-lg md:text-2xl font-semibold drop-shadow-lg animate-fade-in">
                  {banner.title}
                </h2>
                <div className="mt-2 h-[2px] w-12 sm:w-16 bg-gradient-to-r from-blue-400 to-transparent rounded-full"></div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Thông tin chương trình săn quà tháng 12 */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-4 bg-gradient-to-r from-blue-50 via-white to-blue-50 border-t border-blue-200">
        {/* Thông tin ưu đãi */}
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="bg-yellow-100 text-yellow-700 p-2 rounded-full shadow-inner">
            🎁
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-yellow-800">
              Săn quà siêu giá trị tháng 12
            </span>
            <p className="text-xs text-yellow-600">
              Từ nay đến 31/12/2025, cầm sản phẩm từ 5.000.000đ nhận ngay phiếu
              bốc thăm trúng thưởng!
            </p>
          </div>
        </div>
        {/* CTA */}
        <a href="https://www.google.com/maps/place/102+%C4%90.+3+Th%C3%A1ng+2,+Xu%C3%A2n+Kh%C3%A1nh,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1/@10.0296411,105.7618241,1889m/data=!3m1!1e3!4m6!3m5!1s0x31a088231748c1ed:0x349b82a37881e8e7!8m2!3d10.0296413!4d105.7721239!16s%2Fg%2F11q2nfrwt_?entry=ttu&g_ep=EgoyMDI1MTIwMS4wIKXMDSoASAFQAw%3D%3D" className="bg-gradient-to-r cursor-pointer from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 rounded-full shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg">
          Đến cửa hàng ngay
        </a>
      </div>

      {/* Nút điều hướng */}
      <div className="swiper-button-prev-custom opacity-0 group-hover:opacity-100 absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white text-blue-700 hover:text-blue-900  rounded-full shadow-md backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-110 z-20">
        <ChevronLeft />
      </div>
      <div className="swiper-button-next-custom opacity-0 group-hover:opacity-100 absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white text-blue-700 hover:text-blue-900  rounded-full shadow-md backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-110 z-20">
        <ChevronRight />
      </div>
      {/* Chấm điều hướng */}
      <div className="swiper-pagination-custom absolute bottom-3 sm:bottom-5 left-0 right-0 flex justify-center items-center gap-2"></div>
      {/* CSS */}
      <style jsx global>{`
        .swiper-pagination-bullet-custom {
          width: 10px;
          height: 10px;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 9999px;
          transition: all 0.4s ease;
          margin: 0 4px;
        }
        .swiper-pagination-bullet-active-custom {
          width: 24px;
          background: linear-gradient(90deg, #3b82f6, #60a5fa);
          box-shadow: 0 0 6px rgba(59, 130, 246, 0.7);
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease forwards;
        }
      `}</style>
    </div>
  );
}
