

"use client";

import React, { useEffect } from "react";
import Banner from "@/components/Banner/Banner";
import CategoryFixed from "@/components/CategoryDropdown/CategoryDropdown";
import PostSection from "@/components/PostSection/PostSection";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import FeaturedCategories from "@/components/FeaturedCategories/FeaturedCategories";
import TechNewsSection from "@/components/TechNewsSection/TechNewsSection";
import LapTop from "./san-pham/laptop/page";
import DienThoai from "./san-pham/dien-thoai/page";
import GallerySection from "@/components/GallerySection/GallerySection";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import PhuKien from "./san-pham/phu-kien/page";
import XeMayOTo from "./san-pham/xe-may-o-to/page";
import ChatBox from "@/components/ChatBox";
import { Clock, Facebook, Globe, Mail, MapIcon, Phone } from "lucide-react";
import TraCuuLaiXuat from "@/components/GioithieuTraCuuLaiXuat/page";
import DiaChi from "@/components/dia-chi/page";
import WebsiteIntroSection from "./pages/GioithieuWeb/page";

export default function HomePage() {
  // SEO: Dynamic meta tags và structured data
  useEffect(() => {
    // Thông tin website - THAY ĐỔI THEO WEBSITE CỦA BẠN
    const SITE_NAME = "Cửa hàng Nhựt Tân Cần Thơ";
    const SITE_URL =
      typeof window !== "undefined" ? window.location.origin : "";
    const BUSINESS_NAME = "Cửa hàng Nhựt Tân Cần Thơ";
    const PHONE = "0919 63 63 99";
    const EMAIL = "nhuttan060681@gmail.com";
    const ADDRESS =
      "102, Đường 3/2, Phường Xuân Khánh, Quận Ninh Kiều, TP Cần Thơ";

    // 1. Update page title
    document.title = `Laptop, Điện Thoại, Xe Máy thanh lý Cần Thơ  | Nhựt Tân Store`;

    // 2. Update meta description
    const updateMetaTag = (
      name: string,
      content: string,
      isProperty = false
    ) => {
      const attribute = isProperty ? "property" : "name";
      let tag = document.querySelector(`meta[${attribute}="${name}"]`);
      if (tag) {
        tag.setAttribute("content", content);
      } else {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, name);
        tag.setAttribute("content", content);
        document.head.appendChild(tag);
      }
    };

    updateMetaTag(
      "description",
      `Mua laptop Cần Thơ, điện thoại Cần Thơ, xe máy Cần Thơ thanh lý giá tốt tại Nhựt Tân Store.  Địa chỉ: 102 Đường 3/2, Ninh Kiều.`
    );

    updateMetaTag(
      "keywords",
      "mua điện thoại, Điện Thoại cũ, điện thoại Cần Thơ, Laptop cũ, Laptop Cần thơ , laptop chính hãng, phụ kiện công nghệ, iPhone, Samsung, Macbook, điện thoại giá rẻ, laptop giá rẻ"
    );

    updateMetaTag("robots", "index, follow, max-image-preview:large");
    updateMetaTag("author", BUSINESS_NAME);

    // 3. Open Graph tags
    updateMetaTag("og:type", "website", true);
    updateMetaTag(
      "og:title",
      `${SITE_NAME} - Điện Thoại, Laptop , Xe máy thanh lý Giá Rẻ`,
      true
    );
    updateMetaTag(
      "og:description",
      "Mua điện thoại, laptop, phụ kiện công nghệ chính hãng giá tốt. Hổ trợ trả góp qua the tín dụng",
      true
    );
    updateMetaTag("og:url", SITE_URL, true);
    updateMetaTag("og:site_name", SITE_NAME, true);
    updateMetaTag("og:locale", "vi_VN", true);

    // 4. Twitter Card
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag(
      "twitter:title",
      `${SITE_NAME} - Điện Thoại, Laptop , Xe máy thanh lý Giá Rẻ`
    );
    updateMetaTag(
      "twitter:description",
      "Mua điện thoại, laptop , Xe máy thanh lý  giá tốt nhất"
    );

    // 5. Structured Data - Organization Schema
    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: BUSINESS_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONE,
        contactType: "Customer Service",
        areaServed: "VN",
        availableLanguage: "Vietnamese",
      },
      sameAs: [
        "https://www.facebook.com/camdouytincantho",
        "https://zalo.me/0919636399",
      ],
    };

    // 6. Structured Data - Website Schema
    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    };

    // 7. Structured Data - LocalBusiness Schema
    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "ElectronicsStore",
      name: BUSINESS_NAME,
      image: `${SITE_URL}/store-image.jpg`,
      description: "Cửa hàng laptop, điện thoại, xe máy thanh lý tại Cần Thơ.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "102, Đường 3/2, Phường Xuân Khánh",
        addressLocality: "Quận Ninh Kiều",
        addressRegion: "Cần Thơ",
        postalCode: "900000",
        addressCountry: "VN",
      },

      // Tọa độ GPS (quan trọng cho Google Maps):
      geo: {
        "@type": "GeoCoordinates",
        latitude: "10.029864722603419, 105.77214936650856", // Thay bằng tọa độ thật
        longitude: "105.7469",
      },

      telephone: PHONE,
      email: EMAIL,
      openingHours: "Mo-Su 08:00-20:00",
      priceRange: "$$",
      url: SITE_URL,
      hasMap: "https://maps.google.com/?q=102+Đường+3/2+Cần+Thơ",

      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Laptop cũ / Laptop thanh lý",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Điện thoại cũ /  Điện thoại thanh lý",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Xe máy thanh lý",
          },
        },
      ],

      // Đánh giá (nếu có):
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "250",
      },
    };

    // 8. Structured Data - BreadcrumbList
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Trang chủ",
          item: SITE_URL,
        },
      ],
    };

    // Add all schemas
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

    addSchema("organization-schema", organizationSchema);
    addSchema("website-schema", websiteSchema);
    addSchema("localbusiness-schema", localBusinessSchema);
    addSchema("breadcrumb-schema", breadcrumbSchema);

    // 9. Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", SITE_URL);

    // Cleanup function
    return () => {
      [
        "organization-schema",
        "website-schema",
        "localbusiness-schema",
        "breadcrumb-schema",
      ].forEach((id) => {
        document.getElementById(id)?.remove();
      });
    };
  }, []);

  return (
    <>
      <div className="flex flex-col min-h-screen bg-gray-50">
        {/* Hidden H1 for SEO - Google cần H1 ở đầu trang */}
        <h1 className="sr-only">
          Laptop Cần Thơ, Điện Thoại Cần Thơ, Xe Máy Cần Thơ | Nhựt Tân Store
        </h1>

        <section
          aria-label="Chương trình khuyến mãi tại Cửa hàng Nhựt Tân"
          className="flex-1 px-4 sm:px-6 lg:px-8 pt-1"
          itemScope
          itemType="https://schema.org/WebPageElement"
        >
          {/* Hidden SEO Content */}
          <div className="sr-only">
            <h2>
              Khuyến mãi sốc tại Nhựt Tân - Giảm giá điện thoại laptop đến 50%
            </h2>
            <p>
              Chương trình khuyến mãi đặc biệt tại cửa hàng Nhựt Tân. Mua điện
              thoại, laptop, phụ kiện công nghệ giảm giá lên đến 50%. Trả góp 0%
              lãi suất, tặng quà hấp dẫn, giao hàng miễn phí toàn quốc.
            </p>
          </div>

          {/* Hero Layout */}
          <div
            className="flex flex-wrap gap-4 sm:gap-6 lg:gap-2 justify-center lg:justify-start"
            role="region"
            aria-label="Khu vực nội dung chính"
          >
            {/* Category Navigation */}
            <nav
              aria-label="Danh mục sản phẩm công nghệ - Điện thoại, Laptop, Phụ kiện"
              className="order-2 sm:order-1 lg:order-1 flex-shrink-0 w-full sm:w-[220px] lg:w-[280px] flex justify-center lg:justify-start"
              itemProp="hasPart"
              itemScope
              itemType="https://schema.org/SiteNavigationElement"
            >
              <meta itemProp="name" content="Danh mục sản phẩm" />
              <CategoryFixed />
            </nav>

            {/* Promotional Banner - Main Content */}
            <div
              className="order-1 sm:order-2 lg:order-2 flex-1 min-w-[260px] lg:min-w-[500px]"
              itemProp="mainContentOfPage"
              itemScope
              itemType="https://schema.org/WebPageElement"
            >
              <meta itemProp="name" content="Banner khuyến mãi chính" />
              <meta
                itemProp="description"
                content="Các chương trình khuyến mãi đặc biệt về điện thoại, laptop, phụ kiện công nghệ"
              />
              <Banner />
            </div>

            {/* News/Posts Sidebar */}
            <aside
              aria-label="Tin tức và khuyến mãi nổi bật"
              className="order-3 sm:order-3 lg:order-3 flex-shrink-0 w-full sm:w-[220px] lg:w-[280px] hidden lg:flex justify-center lg:justify-end"
              itemProp="hasPart"
              itemScope
              itemType="https://schema.org/WPSideBar"
            >
              <meta itemProp="name" content="Tin tức khuyến mãi" />
              <PostSection />
            </aside>
          </div>

          {/* SEO Rich Content - Hidden but crawlable */}
          <div
            className="sr-only"
            itemScope
            itemType="https://schema.org/Store"
          >
            <span itemProp="name">Cửa hàng Nhựt Tân</span>
            <meta
              itemProp="description"
              content="Cửa hàng công nghệ uy tín chuyên điện thoại, laptop, phụ kiện chính hãng"
            />
            <div itemProp="priceRange">$$</div>
            <div itemProp="openingHours" content="Mo-Su 08:00-21:00">
              Mở cửa: Thứ 2 - thứ bảy 8:00 - 20:00
            </div>

            {/* Keywords for SEO */}
            <ul>
              <li>Khuyến mãi điện thoại tại Cần Thơ</li>
              <li>Giảm giá laptop</li>

              <li>Cửa hàng Nhựt Tân</li>
              <li>Mua điện thoại đã qua sử dụng</li>
              <li>Laptop giá tốt</li>
            </ul>
          </div>
        </section>

        {/* Product Sections - Semantic HTML */}
        <section aria-label="Danh mục Laptop">
          <LapTop />
        </section>

        <section aria-label="Danh mục Điện thoại">
          <DienThoai />
        </section>

        <section aria-label="Danh mục Phụ kiện">
          <PhuKien />
        </section>

        <section aria-label="Danh mục Xe máy ô tô">
          <XeMayOTo />
        </section>

        {/* Additional Sections */}
        {/* <section aria-label="Tra cứu lãi xuất">
          <TraCuuLaiXuat />
        </section> */}

        <section aria-label="Thông tin địa chỉ">
          <DiaChi />
        </section>

        {/*<section aria-label="Giới thiệu website">*/}
        {/*  <WebsiteIntroSection />*/}
        {/*</section>*/}

        {/* Trust Signals Section - Important for SEO */}
        {/* Trust Signals Section */}
        <section className="bg-gradient-to-b from-gray-50 to-white py-16 px-4 mt-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-semibold text-center text-gray-900 mb-10">
              Con Số Tạo Nên Uy Tín
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "10+", label: "Năm kinh nghiệm" },
                { value: "100K+", label: "Khách hàng tin dùng" },
                { value: "2", label: "Chi nhánh trung tâm Cần Thơ" },
                { value: "98%", label: "Khách hàng hài lòng" },
              ].map((item, idx) => (
                  <div
                      key={idx}
                      className="bg-white rounded-xl border border-gray-100 p-6 text-center transition hover:shadow-md"
                  >
                    <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                      {item.value}
                    </div>
                    <div className="text-sm text-gray-600 leading-snug">
                      {item.label}
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section - SEO Optimized */}
        {/* FAQ Section */}
        <section className="px-4 py-16 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 text-center mb-12">
              Câu Hỏi Thường Gặp
            </h2>

            <div
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                itemScope
                itemType="https://schema.org/FAQPage"
            >
              {[
                {
                  q: "Sản phẩm có chất lượng không?",
                  a: "Tất cả sản phẩm đều được kiểm tra kỹ, có nguồn gốc rõ ràng, tem bảo hành và hóa đơn đầy đủ.",
                },
                {
                  q: "Chính sách đổi trả như thế nào?",
                  a: "Đổi trả trong vòng 7 ngày nếu sản phẩm phát sinh lỗi kỹ thuật từ nhà sản xuất.",
                },
                {
                  q: "Có hỗ trợ trả góp không?",
                  a: "Hỗ trợ trả góp 0% lãi suất qua thẻ tín dụng và công ty tài chính, duyệt nhanh trong 15 phút.",
                },
                {
                  q: "Có giao hàng nội ô Cần Thơ không?",
                  a: "Giao hàng nhanh trong 2–4 giờ tại nội ô Thành Phố Cần Thơ.",
                },
              ].map((item, index) => (
                  <details
                      key={index}
                      className="group rounded-xl border border-gray-100 p-5 transition hover:border-gray-200"
                      itemScope
                      itemProp="mainEntity"
                      itemType="https://schema.org/Question"
                  >
                    <summary
                        className="flex items-center justify-between cursor-pointer list-none select-none"
                        itemProp="name"
                    >
            <span className="text-base font-medium text-gray-900 pr-6">
              {item.q}
            </span>

                      <span className="text-gray-400 transition-transform duration-300 group-open:rotate-180">
              ▾
            </span>
                    </summary>

                    <div
                        className="mt-4 text-sm text-gray-600 leading-relaxed animate-fadeIn"
                        itemScope
                        itemProp="acceptedAnswer"
                        itemType="https://schema.org/Answer"
                    >
                      <p itemProp="text">{item.a}</p>
                    </div>
                  </details>
              ))}
            </div>
          </div>

          <style jsx global>{`
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .animate-fadeIn {
      animation: fadeIn 0.3s ease-out;
    }
  `}</style>
        </section>

        {/* Utility Components */}
        <ScrollToTopButton />
        <ChatBox />
      </div>
    </>
  );
}
