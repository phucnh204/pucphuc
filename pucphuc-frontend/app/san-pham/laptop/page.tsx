"use client";

import React, {useState, useEffect, useMemo} from "react";
import { Gift } from "lucide-react";
import { motion } from "framer-motion";
import {Divider, Select} from "antd";
import { useProductsByCategory } from "@/app/hooks/useProducts";
import Pagination from "@/components/Pagination";
import Link from "next/link";

export default function LapTop() {
  const [page, setPage] = useState(1);


  const limit = 6;
  const [brandFilter, setBrandFilter] = useState("all");
  const [priceSort, setPriceSort] = useState("default");
  const normalizeName = (name: string) =>
      name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  const categorySlug = "laptop";

  const { data, isLoading, isError } = useProductsByCategory(
      categorySlug,
      1,
      1000
  );

  const allProducts = (data as any)?.data || [];


  // const products = (productsData as any)?.data || [];


  // const total = (productsData as any)?.total || 0;
  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (brandFilter !== "all") {
      result = result.filter((item: any) => {
        const name = item.name.toLowerCase();

        switch (brandFilter) {
          case "macbook":
            return name.includes("macbook");
          case "dell":
            return name.includes("dell");
          case "hp":
            return name.includes("hp");
          case "asus":
            return name.includes("asus");
          case "lenovo":
            return name.includes("lenovo");
          case "msi":
            return name.includes("msi");
          case "other":
            return !(
                name.includes("macbook") ||
                name.includes("dell") ||
                name.includes("hp") ||
                name.includes("asus") ||
                name.includes("lenovo") ||
                name.includes("msi")
            );
          default:
            return true;
        }
      });
    }

    if (priceSort === "asc") {
      result.sort((a: any, b: any) => a.price - b.price);
    }

    if (priceSort === "desc") {
      result.sort((a: any, b: any) => b.price - a.price);
    }

    return result;
  }, [allProducts, brandFilter, priceSort]);
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredProducts.slice(start, start + limit);
  }, [filteredProducts, page]);
  const total = filteredProducts.length;
  useEffect(() => {
    setPage(1);
  }, [brandFilter, priceSort]);
  // SEO: Dynamic meta tags
  useEffect(() => {
    document.title =
      "Mua Laptop Giá Rẻ | Macbook, Dell, HP, Asus | Hổ Trợ Trả Góp Qua Thẻ Tín Dụng";

    const updateMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMeta(
      "description",
      "Laptop Macbook, Dell, HP, Asus, Lenovo giá tốt nhất. Hổ trợ trả góp qua thẻ tín dụng."
    );
    updateMeta(
      "keywords",
      "laptop, mua laptop, laptop giá rẻ, Macbook, Dell, HP, Asus, laptop giá rẻ, laptop trả góp"
    );

    // Structured Data
    const schema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: allProducts.map((item: any, idx: number) => ({
        "@type": "Product",
        position: idx + 1,
        name: item.name,
        image: item.images?.find((img: any) => img.is_main)?.url,
        offers: {
          "@type": "Offer",
          price: item.price,
          priceCurrency: "VND",
          availability: "https://schema.org/InStock",
        },
      })),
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
    addSchema("laptop-schema", schema);

    return () => {
      document.getElementById("laptop-schema")?.remove();
    };
  }, [allProducts]);

  if (!isLoading && allProducts.length === 0) return null;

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
            <Link href="/" className="hover:text-blue-600">
              Trang chủ
            </Link>
          </li>
          <li>/</li>
          <li className="font-semibold text-gray-800">Laptop</li>
        </ol>
      </nav>
<Divider/>
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl hidden font-extrabold text-gray-900 mb-3">
          Laptop  Giá Rẻ
        </h1>
        <p className="text-gray-700 hidden">
          <strong>Laptop đã qua sử dụng</strong> Macbook, Dell, HP, Asus, MSI với
          giá tốt nhất Cần Thơ, cửa hàng Nhựt Tân Cần Thơ mang chất lượng đến tay người tiêu dùng. Chất lượng đảm bảo, bảo hành dài hạn.
        </p>
      </header>

      {/* Product Grid */}
      <section aria-label="Danh sách laptop">
        <div className="flex flex-wrap gap-4 p-4 ">
          {/* Lọc theo hãng */}
          <Select
              value={brandFilter}
              onChange={setBrandFilter}
              className="w-full sm:w-[200px] rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-700 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 transition-all"
              options={[
                { label: "Thương hiệu - Tất cả", value: "all" },
                { label: "MacBook", value: "macbook" },
                { label: "Dell", value: "dell" },
                { label: "HP", value: "hp" },
                { label: "Asus", value: "asus" },
                { label: "Lenovo", value: "lenovo" },
                { label: "MSI", value: "msi" },
                { label: "Hãng khác", value: "other" },
              ]}
          />

          {/* Sắp xếp giá */}
          <Select
              value={priceSort}
              onChange={setPriceSort}
              className="w-full sm:w-[200px] rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-700 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 transition-all"
              options={[
                { label: "Giá - Mặc định", value: "default" },
                { label: "Giá thấp → cao", value: "asc" },
                { label: "Giá cao → thấp", value: "desc" },
              ]}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {paginatedProducts.map((item: any) => {
            const mainImage =
              item.images?.find((img: any) => img.is_main)?.url ||
              "/uploads/products/default.png";

            return (
                <motion.article
                    key={`laptop-${item.id}`}
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    className="group bg-white rounded-2xl border border-gray-100
  hover:border-orange-500/50 hover:shadow-2xl
  transition-all duration-300 flex flex-col overflow-hidden"
                    itemScope
                    itemType="https://schema.org/Product"
                >
                  <Link href={`/san-pham/${item.id}`}>

                    {/* IMAGE */}
                    <div className="relative bg-gradient-to-b from-orange-50 to-white">

                      

                      <img
                          src={mainImage}
                          alt={`${item.name} - Laptop chính hãng giá tốt`}
                          title={item.name}
                          className="w-full h-52 object-contain p-6 transform group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                          itemProp="image"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="flex flex-col justify-between flex-1 p-4">

                      {/* Tên */}
                      <h3
                          className="text-gray-800 font-semibold text-sm md:text-base mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors"
                          itemProp="name"
                      >
                        {item.name}
                      </h3>

                      {/* Giá */}
                      <div
                          className="flex items-center gap-2 mb-2"
                          itemProp="offers"
                          itemScope
                          itemType="https://schema.org/Offer"
                      >
                        <p
                            className="text-orange-600 font-bold text-lg"
                            itemProp="price"
                            content={item.price.toString()}
                        >
                          {item.price.toLocaleString("vi-VN")}₫
                        </p>



                        <meta itemProp="priceCurrency" content="VND" />
                        <link
                            itemProp="availability"
                            href="https://schema.org/InStock"
                        />
                      </div>

                      {/* Thông số */}
                      {(item.details ?? []).length > 0 && (
                          <ul className="text-[10px] text-gray-600 mb-3 space-y-1">
                            {item.details
                                ?.slice(0, 2)
                                .map((d: any, idx: number) => (
                                    <li
                                        key={`${d.attribute_name}-${idx}`}
                                        className="flex justify-between"
                                    >
                <span className="text-gray-500">
                  {d.attribute_name}
                </span>
                                      <span className="font-medium text-gray-700">
                  {d.attribute_value}
                </span>
                                    </li>
                                ))}
                          </ul>
                      )}


                    </div>
                  </Link>
                </motion.article>
            );
          })}
        </div>
      </section>

      <Divider />

      {/* Pagination */}
      <nav aria-label="Phân trang laptop" className="mt-6 flex justify-end">
        <Pagination
          current={page}
          pageSize={limit}
          total={total}
          onChange={(newPage) => setPage(newPage)}
        />
      </nav>
    </main>
  );
}
