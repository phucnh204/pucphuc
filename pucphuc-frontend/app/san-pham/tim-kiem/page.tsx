"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Divider, Pagination } from "antd";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import axiosInstance from "@/app/libs/axiosConfig";
import { Gift } from "lucide-react";
import Loading from "@/app/loading";


type Product = {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  discount?: number;
  image: string;
  gift?: string | null;
  details?: { attribute_name: string; attribute_value: string }[];
};

export default function SanPhamTimKiem() {
  const searchParams = useSearchParams();
  const initialKeyword = searchParams.get("keyword") || "";

  const [keyword, setKeyword] = useState(initialKeyword);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 6;
  const [total, setTotal] = useState(0);
  const [searched, setSearched] = useState(false);

  const fetchProducts = async (k: string, p: number) => {
    if (!k.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await axiosInstance.get("/products/search", {
        params: { keyword: k, page: p, limit },
      });

      const data = res.data.data || [];
      const totalCount = res.data.total || data.length;

      const mappedProducts: Product[] = data.map((item: any) => ({
        id: item.id,
        name: item.name,
        price: item.price.toLocaleString("vi-VN") + "₫",
        oldPrice: item.old_price ? item.old_price.toLocaleString("vi-VN") + "₫" : undefined,
        discount: item.discount,
        image: item.images?.find((img: any) => img.is_main)?.url || "/uploads/products/default.png",
        gift: item.gift,
        details: item.details,
      }));

      setProducts(mappedProducts);
      setTotal(totalCount);
    } catch (err) {
      console.error(err);
      setProducts([]);
      setTotal(0);
    }
    setLoading(false);
  };

  // Fetch on mount if keyword exists or page changes
  useEffect(() => {
    if (initialKeyword) fetchProducts(initialKeyword, page);
  }, [initialKeyword, page]);

  // SEO: update title
  useEffect(() => {
    document.title = keyword ? `Tìm kiếm "${keyword}" | Nhựt Tân Store` : "Tìm kiếm sản phẩm";
  }, [keyword]);

  // Structured Data for SEO
  useEffect(() => {
    if (!products.length) return;

    const productListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": products.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Product",
          "name": item.name,
          "image": item.image,
          "offers": {
            "@type": "Offer",
            "price": item.price.replace(/\D/g, ""),
            "priceCurrency": "VND",
            "availability": "https://schema.org/InStock"
          }
        }
      }))
    };

    let script = document.getElementById("product-list-schema") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "product-list-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(productListSchema);

    return () => {
      document.getElementById("product-list-schema")?.remove();
    };
  }, [products]);

  return (
    <main className="bg-gradient-to-b from-gray-50 to-white py-12 lg:px-20 px-4">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-600">
          <li>
            <Link href="/" className="hover:text-blue-600">Trang chủ</Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="font-semibold text-gray-800">Tìm kiếm</li>
        </ol>
      </nav>

      {/* <header className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight drop-shadow-sm">
          Kết quả tìm kiếm: {keyword}
        </h1>
      </header> */}

      {loading && <Loading />}

      {!loading && searched && (
        <>
          <section aria-label="Danh sách sản phẩm">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {products.length > 0 ? products.map((p) => (
                <motion.article
                  key={p.id}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="group flex flex-col bg-white rounded shadow-md border border-gray-100 hover:shadow-2xl hover:border-blue-500/40 overflow-hidden transition-all duration-300"
                >
                  <Link href={`/san-pham/${p.id}`}>
                    <div className="relative bg-gray-50">
                      <img
                        src={p.image}
                        alt={p.name}
                        title={p.name}
                        className="w-full h-52 object-contain p-6 transform group-hover:scale-105 transition-transform duration-500 ease-out"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1 p-4">
                      <h3 className="text-gray-900 font-semibold text-sm md:text-base mb-2 line-clamp-2 group-hover:text-blue-600">
                        {p.name}
                      </h3>
                      <div className="flex items-center gap-2 mb-2">
                        <p className="text-blue-600 font-bold text-lg">{p.price}</p>
                      </div>
                      {(p.details ?? []).length > 0 && (
                        <ul className="text-xs text-gray-600 mb-2 space-y-1">
                          {p.details?.map((d, idx) => (
                            <li key={`${d.attribute_name}-${idx}`}>
                              {d.attribute_name}: {d.attribute_value}
                            </li>
                          ))}
                        </ul>
                      )}
                      {p.gift && (
                        <div className="text-xs bg-blue-50 border border-blue-100 text-blue-600 px-2 py-1 rounded-md inline-flex items-center gap-1">
                          <Gift size={13} /> {p.gift}
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.article>
              )) : (
                <p className="text-center text-gray-500 col-span-full">
                  Không tìm thấy sản phẩm nào.
                </p>
              )}
            </div>
          </section>

          <Divider />

          <nav aria-label="Phân trang sản phẩm" className="mt-6 flex justify-end">
            <Pagination
              current={page}
              pageSize={limit}
              total={total}
              onChange={(newPage) => setPage(newPage)}
              showSizeChanger={false}
            />
          </nav>
        </>
      )}
    </main>
  );
}
