"use client";

import React from "react";
import {
  List,
  ChevronDown,
  ChevronRight,
  Smartphone,
  Monitor,
  Gift,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { useCategories } from "@/app/hooks/useCategories";

export default function CategoryFixed() {
  const { data: categories, isLoading, isError } = useCategories();

  // Map slug hoặc name với icon
  const getIcon = (slug: string) => {
    switch (slug) {
      case "dien-thoai":
        return (
          <Smartphone
            className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors"
            strokeWidth={1.5}
          />
        );
      case "laptop":
        return (
          <Monitor
            className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors"
            strokeWidth={1.5}
          />
        );
      case "phu-kien":
        return (
          <Gift
            className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors"
            strokeWidth={1.5}
          />
        );
      case "xe-may":
        return (
          <Truck
            className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors"
            strokeWidth={1.5}
          />
        );
      default:
        return (
          <List
            className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors"
            strokeWidth={1.5}
          />
        );
    }
  };

  return (
    <div
      className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300
                 w-full md:w-[230px] lg:w-[310px] border border-gray-100"
    >
      {/* Header */}
      <div className="flex items-center gap-2 text-blue-800 font-semibold px-4 py-3 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-blue-100">
        <List className="w-5 h-5" />
        <span className="text-sm sm:text-base uppercase tracking-wide">
          Danh mục sản phẩm
        </span>
      </div>

      {/* Nội dung động */}
      <div className="relative">
        {isLoading ? (
          <div className="p-4 space-y-2">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-4 bg-gray-200 rounded-full animate-pulse w-3/4 mx-auto"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="p-4 text-center text-red-500">Lỗi tải dữ liệu</div>
        ) : (
          <ul className="p-3 text-gray-700 text-sm sm:text-md space-y-1 max-h-[280px] sm:max-h-80 overflow-y-auto scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none]">
            {categories
              ?.filter((item: any) => item.isActive)
              .map((item: any) => (
                <li
                  key={item.id}
                  className="group flex items-center justify-between px-3 sm:px-4 py-2 rounded-lg cursor-pointer
                             transition-all duration-200 hover:bg-blue-50 hover:text-blue-600"
                >
                  <Link
                    href={`/san-pham/${item.slug}`}
                    className="flex items-center gap-2 w-full"
                  >
                    {getIcon(item.slug)}
                    <span className="font-medium truncate">
                      {item.slug === "dien-thoai"
                        ? "Điện thoại / iPad"
                        : item.name}
                    </span>
                  </Link>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-blue-600 transition-transform group-hover:translate-x-1" />
                </li>
              ))}
          </ul>
        )}

        {/* Gradient mờ phía dưới */}
        <div className="absolute bottom-6 sm:bottom-10 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />

        {/* Cuộn chỉ dẫn */}
        <div className="text-center text-gray-400 text-xs py-1 flex justify-center items-center gap-1 animate-bounce">
          <ChevronDown className="w-4 h-4 inline-block" />
          <span>Cuộn để xem thêm</span>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-gradient-to-b from-gray-50 to-white px-6 py-6 space-y-6 shadow-sm">
        <div className="grid sm:grid-cols-1 gap-1">
          {/* CN1 */}
          <div className="flex items-start gap-3">
            <p className="font-semibold text-gray-800">CN1</p>
            <p className="text-gray-600 text-sm">
              0346636399 - 102 Đường 3/2, P. Xuân Khánh, Q. Ninh Kiều, Cần Thơ
            </p>
          </div>

          {/* CN2 */}
          <div className="flex items-start gap-3">
            <p className="font-semibold text-gray-800">CN2</p>
            <p className="text-gray-600 text-sm">
              0879393955 - 555 Đường 30/4, P. Hưng Lợi, Q. Ninh Kiều, Cần Thơ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
