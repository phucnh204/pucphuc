"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Divider, Pagination } from "antd";
import { useProductsByCategory } from "@/app/hooks/useProducts";
import { Product } from "../type";
import { Gift } from "lucide-react";
import Link from "next/link";

export default function XeMayOTo() {
  const [page, setPage] = useState(1);
  const limit = 6;
  const categorySlug = "xe-may-o-to";

  const {
    data: productsData,
    isLoading,
    isError,
  } = useProductsByCategory(categorySlug, page, limit);

  const products = (productsData as any)?.data || [];
  const total = (productsData as any)?.total || 0;

  // SEO: Dynamic meta tags
  useEffect(() => {
    document.title = " Xe Máy - Ô Tô thanh lý tại Cần Thơ - Tại Cửa hàng Nhựt Tân.";
    
    const updateMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMeta('description', 'Xe máy - ô tô thanh lý giá tốt tại Cần Thơ. Tại Cửa hàng Nhựt Tân.');
    updateMeta('keywords', 'Xe máy, mua xe máy, mua ô tô, xe máy giá rẻ, ô tô giá rẻ tại Cần Thơ');

    // Structured Data
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": products.map((item: any, idx: number) => ({
        "@type": "Product",
        "position": idx + 1,
        "name": item.name,
        "image": item.images?.find((img: any) => img.is_main)?.url,
        "offers": {
          "@type": "Offer",
          "price": item.price,
          "priceCurrency": "VND",
          "availability": "https://schema.org/InStock"
        }
      }))
    };

    const addSchema = (id: string, schema: any) => {
      let script = document.getElementById(id) as HTMLScriptElement | null;

      if (!script) {
        script = document.createElement("script") as HTMLScriptElement;
        script.id = id;
        script.type = "application/ld+json";
        document.head.appendChild(script);
      }

      script.textContent = JSON.stringify(schema);
    };
    addSchema("xemay-oto-schema", schema);

    return () => {
      document.getElementById('xemay-oto-schema')?.remove();
    };
  }, [products]);

  if (!isLoading && products.length === 0) return null;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40 text-gray-500">
        Đang tải dữ liệu...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500">Không thể tải sản phẩm</div>
    );
  }

  return (
    <main className="bg-gradient-to-b from-gray-50 to-white py-12 lg:px-20 px-4">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol className="flex items-center gap-2 text-sm text-gray-600">
          <li>
            <Link href="/" className="hover:text-blue-600">Trang chủ</Link>
          </li>
          <li>/</li>
          <li className="font-semibold text-gray-800">Xe máy - Ô tô</li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-6">
        <h1 className=" hidden text-3xl font-extrabold text-gray-900 mb-3">
          Xe Máy - Ô Tô Thanh Lý Tại Cần Thơ
        </h1>
        <p className="hidden text-gray-700 max-w-3xl">
          <strong>Xe máy - ô tô thanh lý</strong> giá tốt tại Cần Thơ. Tại Cửa hàng Nhựt Tân.
        </p>
      </header>
<Divider/>
      {/* Product Grid */}
      <section aria-label="Danh sách phụ kiện xe">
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
              <motion.article
                key={`xemay-${p.id}`}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="group flex flex-col bg-white rounded shadow-md border border-gray-100 hover:shadow-2xl hover:border-blue-500/40 overflow-hidden transition-all duration-300"
                itemScope
                itemType="https://schema.org/Product"
              >
                <Link href={`/san-pham/${item.id}`}>
                  {/* Image */}
                  <div className="relative bg-gray-50">
                    <img
                      src={mainImage}
                      alt={`${p.name} - Phụ kiện ô tô xe máy chính hãng`}
                      title={p.name}
                      className="w-full h-52 object-contain p-6 transform group-hover:scale-105 transition-transform duration-500 ease-out"
                      loading="lazy"
                      itemProp="image"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between flex-1 p-4">
                    <h3
                      className="text-gray-900 font-semibold text-sm md:text-base mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200"
                      itemProp="name"
                    >
                      {p.name}
                    </h3>

                    <div className="flex flex-col">
                      {/* Price */}
                      <div
                        className="flex items-center gap-2 mb-1"
                        itemProp="offers"
                        itemScope
                        itemType="https://schema.org/Offer"
                      >
                        <p
                          className="text-blue-600 font-bold text-lg"
                          itemProp="price"
                          content={item.price.toString()}
                        >
                          {p.price}
                        </p>
                        <meta itemProp="priceCurrency" content="VND" />
                        <link itemProp="availability" href="https://schema.org/InStock" />
                      </div>

                      {/* Gift */}
                      {p.gift && (
                        <div className="text-xs bg-blue-50 border border-blue-100 text-blue-600 px-2 py-1 rounded-md inline-flex items-center gap-1 mt-2">
                          <Gift size={13} />
                          {p.gift}
                        </div>
                      )}

                      {/* Details */}
                      {(p.details ?? []).length > 0 && (
                        <ul className="mt-2 text-xs text-gray-600 space-y-1">
                          {(p.details ?? []).slice(0, 3).map((d, idx) => (
                            <li key={`${d.attribute_name}-${idx}`}>
                              {d.attribute_name}: {d.attribute_value}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </section>

      <Divider />

      {/* Pagination */}
      <nav aria-label="Phân trang phụ kiện xe" className="mt-6 flex justify-end">
        <Pagination
          current={page}
          pageSize={limit}
          total={total}
          onChange={(newPage) => setPage(newPage)}
          showSizeChanger={false}
        />
      </nav>

      
    </main>
  );
}