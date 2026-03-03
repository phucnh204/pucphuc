"use client";
import React, { useEffect } from "react";
import { Card } from "antd";
import {
  CheckCircleOutlined,
  TeamOutlined,
  FlagOutlined,
} from "@ant-design/icons";
import { ClipboardCheck, Search, ShieldCheck, Award, Users, Target } from "lucide-react";
import Link from "next/link";

export default function GioiThieu() {
  useEffect(() => {
    // SEO: Dynamic meta tags
    document.title = "Giới Thiệu Nhựt Tân Store - Cửa Hàng Công Nghệ Uy Tín Tại Cần Thơ";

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
      "Nhựt Tân Store - Cửa hàng laptop, điện thoại, xe máy uy tín tại Cần Thơ với hơn 10 năm kinh nghiệm. Sản phẩm chính hãng, giá tốt, bảo hành dài hạn."
    );
    updateMeta(
      "keywords",
      "giới thiệu Nhựt Tân, cửa hàng công nghệ Cần Thơ, mua laptop Cần Thơ, điện thoại Cần Thơ"
    );

    // Open Graph
    updateMeta("og:title", "Giới Thiệu Nhựt Tân Store | Cửa Hàng Công Nghệ Uy Tín", true);
    updateMeta("og:description", "10+ năm kinh nghiệm, 100,000+ khách hàng tin dùng", true);
    updateMeta("og:type", "website", true);

    // About Page Schema
    const aboutSchema = {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "Giới thiệu Nhựt Tân Store",
      "description": "Cửa hàng công nghệ uy tín tại Cần Thơ",
      "mainEntity": {
        "@type": "Organization",
        "name": "Nhựt Tân Store",
        "description": "Cửa hàng laptop, điện thoại, xe máy chính hãng tại Cần Thơ",
        "foundingDate": "2013",
        "slogan": "Chất lượng - Uy tín - Giá tốt",
        "areaServed": {
          "@type": "City",
          "name": "Cần Thơ"
        }
      }
    };

    let script = document.getElementById("about-schema") as HTMLScriptElement | null;
if (!script) {
  script = document.createElement("script") as HTMLScriptElement;
  script.id = "about-schema";
  script.type = "application/ld+json";
  document.head.appendChild(script);
}
script.textContent = JSON.stringify(aboutSchema);


    return () => {
      document.getElementById("about-schema")?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="bg-white border-b px-4 sm:px-6 lg:px-20 py-3">
        <ol className="flex items-center gap-2 text-sm" itemScope itemType="https://schema.org/BreadcrumbList">
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <Link href="/" className="text-blue-600 hover:text-blue-800" itemProp="item">
              <span itemProp="name">Trang chủ</span>
            </Link>
            <meta itemProp="position" content="1" />
          </li>
          <li className="text-gray-400">/</li>
          <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
            <span itemProp="name" className="font-semibold text-gray-800">Giới thiệu</span>
            <meta itemProp="position" content="2" />
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 mb-4">
            Giới thiệu về <span className="text-blue-800">Nhựt Tân Store</span>
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Với hơn <strong>10 năm kinh nghiệm</strong> trong ngành công nghệ, 
            Nhựt Tân Store tự hào là địa chỉ tin cậy hàng đầu tại Cần Thơ 
            chuyên cung cấp laptop, điện thoại, xe máy và phụ kiện công nghệ chính hãng.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
              <Award className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
              <div className="text-gray-700 font-medium">Năm kinh nghiệm</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <div className="text-4xl font-bold text-green-600 mb-2">100N+</div>
              <div className="text-gray-700 font-medium">Khách hàng tin dùng</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
              <Target className="w-12 h-12 text-purple-600 mx-auto mb-3" />
              <div className="text-4xl font-bold text-purple-600 mb-2">2</div>
              <div className="text-gray-700 font-medium">Chi nhánh tại Cần Thơ</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
              <ShieldCheck className="w-12 h-12 text-orange-600 mx-auto mb-3" />
              <div className="text-4xl font-bold text-orange-600 mb-2">98%</div>
              <div className="text-gray-700 font-medium">Hài lòng</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Tại Sao Chọn Nhựt Tân Store?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-blue-100">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 text-white flex items-center justify-center rounded-xl mb-6 shadow-lg">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Sản Phẩm Chính Hãng 100%
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Tất cả sản phẩm đều có nguồn gốc rõ ràng, tem chống hàng giả, 
                phiếu bảo hành chính hãng và hóa đơn VAT đầy đủ.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-green-100">
              <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-700 text-white flex items-center justify-center rounded-xl mb-6 shadow-lg">
                <ClipboardCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Giá Cả Cạnh Tranh
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Cam kết giá tốt nhất thị trường Cần Thơ. Nếu tìm được giá rẻ hơn, 
                chúng tôi sẵn sàng điều chỉnh giá cho khách hàng.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition border border-purple-100">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 text-white flex items-center justify-center rounded-xl mb-6 shadow-lg">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Hỗ Trợ Trả Góp 0%
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Hỗ trợ trả góp qua thẻ tín dụng với lãi suất 0%. 
                Thủ tục đơn giản, duyệt nhanh chỉ trong 15 phút.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">
            Giá Trị Cốt Lõi
          </h2>
          <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto mb-12"></div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <FlagOutlined className="text-blue-600 text-5xl mb-4" />,
                title: "Tận Tâm",
                desc: "Luôn đặt lợi ích của khách hàng lên hàng đầu trong mọi quyết định và hành động của chúng tôi.",
              },
              {
                icon: <TeamOutlined className="text-blue-600 text-5xl mb-4" />,
                title: "Chuyên Nghiệp",
                desc: "Đội ngũ nhân viên được đào tạo bài bản, có kỹ năng cao và thái độ phục vụ chuyên nghiệp.",
              },
              {
                icon: <CheckCircleOutlined className="text-blue-600 text-5xl mb-4" />,
                title: "Chất Lượng",
                desc: "Cam kết cung cấp sản phẩm và dịch vụ đạt tiêu chuẩn cao nhất, không ngừng nâng cao chất lượng.",
              },
            ].map((item, i) => (
              <Card
                key={i}
                className="hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 rounded-2xl border border-gray-200"
              >
                {item.icon}
                <h3 className="text-xl font-semibold text-blue-700 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto prose prose-blue">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Câu Chuyện Của Nhựt Tân Store
          </h2>
          <div className="text-gray-700 space-y-4 leading-relaxed">
            <p>
              <strong>Nhựt Tân Store</strong> với mục tiêu 
              mang đến cho người dân Cần Thơ những sản phẩm công nghệ chất lượng cao 
              với giá cả hợp lý. Từ một cửa hàng nhỏ, chúng tôi đã không ngừng phát triển 
              và hiện có 2 chi nhánh tại trung tâm thành phố Cần Thơ.
            </p>
            <p>
              Với phương châm <strong>"Chất lượng - Uy tín - Giá tốt"</strong>, 
              Nhựt Tân Store đã phục vụ hơn 100,000 khách hàng trên khắp khu vực 
              Đồng bằng sông Cửu Long. Chúng tôi chuyên cung cấp:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Laptop:</strong> Macbook, Dell, HP, Asus, Lenovo, MSI...</li>
              <li><strong>Điện thoại:</strong> iPhone, Samsung, Xiaomi, OPPO, Vivo...</li>
              <li><strong>Xe máy - Ô tô:</strong> Honda, Yamaha, SYM...</li>
              <li><strong>Phụ kiện:</strong> Tai nghe, sạc dự phòng, ốp lưng, balo laptop...</li>
            </ul>
            <p>
              Đến với Nhựt Tân Store, quý khách không chỉ mua được sản phẩm chất lượng 
              mà còn được trải nghiệm dịch vụ tư vấn chuyên nghiệp, nhiệt tình. 
              Chúng tôi cam kết:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Sản phẩm 100% chính hãng</li>
              <li>Bảo hành chính hãng dài hạn</li>
              <li>Giá cả minh bạch, không phát sinh</li>
              <li>Hỗ trợ trả góp 0% lãi suất</li>
              <li>Giao hàng nhanh trong 2-4 giờ</li>
              <li>Đổi trả trong 7 ngày nếu có lỗi</li>
            </ul>
            <p>
              Hãy đến và trải nghiệm sự khác biệt tại <strong>Nhựt Tân Store</strong> - 
              Địa chỉ tin cậy cho mọi nhu cầu công nghệ của bạn tại Cần Thơ!
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 px-6 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Liên Hệ Với Chúng Tôi Ngay Hôm Nay
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Để được tư vấn và hỗ trợ tốt nhất
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:0919636399" 
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Hotline: 0346 63 63 99
            </a>
            <a 
              href="https://zalo.me/0346636399" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-400 transition"
            >
              Chat Zalo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}