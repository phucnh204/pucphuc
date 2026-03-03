

"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Select, Divider, Pagination } from "antd";
import { useProductsByCategory } from "@/app/hooks/useProducts";
import { Product } from "../type";
import { Headphones, Usb, Monitor, Gift, Battery } from "lucide-react";
import Link from "next/link";

export default function PhuKien() {
  const [page, setPage] = useState(1);
  const limit = 6; // số sản phẩm mỗi trang
  const categorySlug = "phu-kien";

  const {
    data: productsData,
    isLoading,
    isError,
  } = useProductsByCategory(categorySlug, page, limit);

  const products = (productsData as any)?.data || [];
  const total = (productsData as any)?.total || 0;
if (!isLoading && products.length === 0) return null;


  return (
    <main className=" bg-gradient-to-b from-gray-50 to-white py-12 lg:px-20 px-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight drop-shadow-sm">
          Phụ kiện chính hãng
        </h1>

      </div>

      {/* Loading / Error */}
      {isLoading && (
        <div className="flex justify-center items-center h-40 text-gray-500 text-lg">
          Đang tải dữ liệu...
        </div>
      )}
      {isError && (
        <div className="text-center text-red-500 text-lg">
          Không thể tải sản phẩm phụ kiện.
        </div>
      )}

      {/* Product Grid */}
      {!isLoading && products.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {products.map((item: any) => {
              const mainImage =
                item.images?.find((img: any) => img.is_main)?.url ||
                item.image ||
                "/uploads/products/default.png";

              const p: Product = {
                id: item.id,
                name: item.name,
                price: item.price.toLocaleString("vi-VN") + "₫",
                oldPrice: item.old_price
                  ? item.old_price.toLocaleString("vi-VN") + "₫"
                  : undefined,
                discount: item.discount,
                image: mainImage,
                gift: item.gift,
                details: item.details || [],
              };

              return (
                <motion.div
                  key={p.id}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="group flex flex-col bg-white rounded shadow-md border border-gray-100 hover:shadow-2xl hover:border-blue-500/40 overflow-hidden transition-all duration-300"
                >
                  <Link href={`/san-pham/${item.id}`}>
                  {/* Ảnh */}
                  <div className="relative bg-gray-50">
                    {/* {p.discount && (
                      <span className="absolute top-3 left-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-md">
                        -{p.discount}%
                      </span>
                    )} */}
                    <img
                      src={mainImage}
                      alt={p.name}
                      className="w-full h-52 object-contain p-6 transform group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>

                  {/* Nội dung */}
                  <div className="flex flex-col justify-between flex-1 p-4">
                    <h3 className="text-gray-900 font-semibold text-sm md:text-base mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                      {p.name}
                    </h3>

                    {/* Giá */}
                    <div className="flex items-center gap-2 mb-2">
                      <p className="text-blue-600 font-bold text-lg">
                        {p.price}
                      </p>
                      {/* {p.oldPrice && (
                        <span className="text-gray-400 text-sm line-through">
                          {p.oldPrice}
                        </span>
                      )} */}
                    </div>

                    {/* Chi tiết phụ kiện */}
                    {(p.details ?? []).length > 0 && (
                      <ul className="text-xs text-gray-600 mb-2 space-y-1">
                         {p.details?.slice(0, 5).map((d) => (
                          <li
                            key={d.attribute_name}
                            className="flex items-center gap-1"
                          >
                            <span>
                              {d.attribute_name}: {d.attribute_value}
                            </span>
                          </li>
                        ))}
                      </ul>
                      
                    )} 

                    {/* Quà tặng */}
                    {p.gift && (
                      <div className="text-xs bg-blue-50 border border-blue-100 text-blue-600 px-2 py-1 rounded-md inline-flex items-center gap-1">
                        <Gift size={13} /> {p.gift}
                      </div>
                    )}
                  </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <Divider />

          {/* Pagination */}
          <div className="mt-6 flex justify-end">
            <Pagination
              current={page}
              pageSize={limit}
              total={total}
              onChange={(newPage) => setPage(newPage)}
              showSizeChanger={false}
            />
          </div>
        </>
      ) : (
        !isLoading && (
          <p className="text-center text-gray-500 col-span-full">
            {/* Chưa có sản phẩm phụ kiện. */}
          </p>
        )
      )}
    </main>
  );
}
