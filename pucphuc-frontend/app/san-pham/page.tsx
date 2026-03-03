"use client";

import React, { useEffect } from "react";
import LapTop from "./laptop/page";
import DienThoai from "./dien-thoai/page";
import PhuKien from "./phu-kien/page";
import XeMayOTo from "./xe-may-o-to/page";
import Link from "next/link";

export default function SanPham() {
  useEffect(() => {
    // SEO: Dynamic meta tags
    document.title =
      "Sản Phẩm Công Nghệ Giá Rẻ - Laptop, Điện Thoại, Xe Máy | Nhựt Tân Store";

    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let meta = document.querySelector(`meta[${attr}="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    updateMeta(
      "description",
      "Khám phá bộ sưu tập laptop, điện thoại, xe máy, phụ kiện công nghệ chính hãng giá tốt nhất tại Cần Thơ. Bảo hành chính hãng, trả góp 0%."
    );
    updateMeta(
      "keywords",
      "sản phẩm công nghệ, laptop Cần Thơ, điện thoại Cần Thơ, xe máy Cần Thơ, phụ kiện công nghệ"
    );

    // Open Graph
    updateMeta("og:title", "Sản Phẩm Công Nghệ Giá Rẻ | Nhựt Tân Store", true);
    updateMeta(
      "og:description",
      "Laptop, điện thoại, xe máy chính hãng giá tốt",
      true
    );
    updateMeta("og:type", "website", true);

    // Structured Data - CollectionPage
    const schema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Sản Phẩm Công Nghệ",
      description: "Bộ sưu tập laptop, điện thoại, xe máy chính hãng",
      url: typeof window !== "undefined" ? window.location.href : "",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: typeof window !== "undefined" ? window.location.origin : "",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Sản phẩm",
          },
        ],
      },
    };

    let script = document.getElementById(
      "sanpham-schema"
    ) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script") as HTMLScriptElement;
      script.id = "sanpham-schema";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);

    return () => {
      document.getElementById("sanpham-schema")?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 ">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="bg-white border-b px-4 sm:px-6 lg:px-20 py-3 hidden"
      >
        <ol
          className="flex items-center gap-2 text-sm"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          <li
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-800"
              itemProp="item"
            >
              <span itemProp="name">Trang chủ</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li className="text-gray-400">/</li>
          <li
            itemProp="itemListElement"
            itemScope
            itemType="https://schema.org/ListItem"
          >
            <span itemProp="name" className="font-semibold text-gray-800">
              Sản phẩm
            </span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      {/* Header Section với SEO content */}
      <header className="hidden bg-gradient-to-r from-blue-50 to-blue-100 py-12 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sản Phẩm Công Nghệ Chính Hãng Tại Cần Thơ
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed max-w-3xl">
            Khám phá bộ sưu tập <strong>laptop</strong>,{" "}
            <strong>điện thoại</strong>,<strong> xe máy</strong>, và{" "}
            <strong>phụ kiện công nghệ</strong> chính hãng với giá tốt nhất tại
            Cần Thơ. Chúng tôi cam kết chất lượng, bảo hành chính hãng, hỗ trợ
            trả góp 0% lãi suất.
          </p>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="#laptop"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Laptop
            </a>
            <a
              href="#dien-thoai"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Điện thoại
            </a>
            <a
              href="#phu-kien"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              Phụ kiện
            </a>
            <a
              href="#xe-may"
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
            >
              Xe máy - Ô tô
            </a>
          </div>
        </div>
      </header>

      {/* Product Categories */}
      <main className="">
        <section id="laptop" aria-label="Danh mục Laptop">
          <LapTop />
        </section>

        <section
          id="dien-thoai"
          aria-label="Danh mục Điện thoại"
          className="mt-12"
        >
          <DienThoai />
        </section>

        <section id="phu-kien" aria-label="Danh mục Phụ kiện" className="mt-12">
          <PhuKien />
        </section>

        <section
          id="xe-may"
          aria-label="Danh mục Xe máy ô tô"
          className="mt-12"
        >
          <XeMayOTo />
        </section>
      </main>

      {/* SEO Content Section */}
      <section className="bg-white py-12 px-4 sm:px-6 lg:px-20 border-t">
        <div className="max-w-4xl mx-auto prose prose-blue">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Tại Sao Nên Mua Sản Phẩm Công Nghệ Tại Nhựt Tân Store?
          </h2>
          <div className="text-gray-700 space-y-4">
            <p>
              <strong>Nhựt Tân Store</strong> là địa chỉ tin cậy hàng đầu tại
              Cần Thơ chuyên cung cấp laptop, điện thoại, xe máy và phụ kiện
              công nghệ chính hãng. Với hơn 10 năm kinh nghiệm, chúng tôi tự hào
              mang đến cho khách hàng:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Giá cả cạnh tranh nhất thị trường Cần Thơ</li>
              <li>Bảo hành chính hãng dài hạn</li>
              <li>Hỗ trợ trả góp 0% lãi suất qua thẻ tín dụng</li>

              <li>Đội ngũ tư vấn chuyên nghiệp, nhiệt tình</li>
            </ul>
            <p>
              Dù bạn đang tìm kiếm <strong>laptop văn phòng</strong>,{" "}
              <strong>laptop gaming</strong>,<strong> điện thoại iPhone</strong>
              , <strong>điện thoại Samsung</strong> hay
              <strong> xe máy Honda</strong>, <strong>xe máy Yamaha</strong> -
              chúng tôi đều có đầy đủ với mức giá phù hợp mọi nhu cầu.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
