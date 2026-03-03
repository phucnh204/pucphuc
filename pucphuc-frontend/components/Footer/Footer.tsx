import { Divider } from "antd/lib";
import {
  Clock,
  Facebook,
  FacebookIcon,
  Globe,
  HelpCircle,
  HelpCircleIcon,
  HelpingHand,
  MailIcon,
  MessageCircle,
  PhoneCall,
  PhoneCallIcon,
} from "lucide-react";
import React from "react";

function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Thông tin cửa hàng */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-blue-400 flex items-center gap-3">
              Cửa hàng Nhựt Tân
              <a href="http://online.gov.vn/Home/WebDetails/138219">
                <img
                  src="/bct-logo.png"
                  alt="Bộ Công Thương"
                  className="w-40 rounded-xl h-auto object-contain"
                />
              </a>
            </h3>

            <p className="text-gray-300 mb-4">
              Hệ thống uy tín với hơn 20+ năm kinh nghiệm. Chúng tôi cam kết mang
              đến dịch vụ tốt nhất với quy trình nhanh chóng.
            </p>
          </div>

          {/* Liên hệ */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">
              Liên hệ
            </h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-1">
                <PhoneCall className="w-4 h-4 text-blue-400" />
                <span>Hotline: 0919 6363 99 </span>
              </li>
              {/*<li className="flex items-center gap-2">*/}
              {/*  <Globe className="w-4 h-4 text-blue-400" />*/}
              {/*  <a*/}
              {/*    href="https://nhuttanstore.com"*/}
              {/*    className="hover:text-blue-400 transition"*/}
              {/*  >*/}
              {/*    nhuttanstore.com*/}
              {/*  </a>*/}
              {/*</li>*/}
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-blue-400" />
                <a
                  href="https://zalo.me/0346636399"
                  className="hover:text-blue-400 transition"
                >
                  <span> 0346 6363 99 | 0979 3939 55</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FacebookIcon className="w-4 h-4 text-blue-400" />
                <a
                  href="https://www.facebook.com/camdouytincantho"
                  className="hover:text-blue-400 transition"
                >
                  <span>Fanpage Cửa Hàng Nhựt Tân</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Giờ làm việc */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-400">
              Giờ làm việc
            </h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Thứ 2 - Thứ 7</p>
                  <p className="text-sm">8:00 - 20:00</p>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium">Chủ nhật</p>
                  <p className="text-sm">Nghỉ</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Chính sách */}
        <div className="border-t border-amber-200 pt-6 mb-6">
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a
              href="/chinh-sach-bao-mat"
              className="text-white hover:text-amber-100 hover:underline"
            >
              Chính sách bảo mật
            </a>
            <span className="text-gray-400">|</span>
            <a
              href="/dieu-khoan-su-dung"
              className="text-white hover:text-amber-100 hover:underline"
            >
              Điều khoản sử dụng
            </a>
            <span className="text-gray-400">|</span>
            <a
              href="/chinh-sach-giai-quyet-khieu-nai"
              className="text-white hover:text-amber-100 hover:underline"
            >
              Chính sách giải quyết khiếu nại
            </a>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Hệ thống cửa hàng Nhựt Tân.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
