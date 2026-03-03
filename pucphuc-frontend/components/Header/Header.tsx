"use client";

import { useState, useEffect } from "react";
import {
  MapPinCheckInside,
  ChevronDown,
  UserCircle,
  Menu,
  X,
  Phone,
  Clock,
  Facebook,
  Globe, Info, ShieldCheck, Package
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";


type MenuItem = {
  title: string;
  path: string;
  icon: React.ReactNode;
};


function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [keyword, setKeyword] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      title: "Giới thiệu",
      path: "/gioi-thieu",
      icon: <Info className="w-4 h-4" />,
    },
    {
      title: "Sản phẩm",
      path: "/san-pham",
      icon: <Package className="w-4 h-4" />,
    },
    {
      title: "Tra cứu BH",
      path: "/tra-cuu-bao-hanh",
      icon: <ShieldCheck className="w-4 h-4" />,
    },
  ]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = () => {
    if (!keyword.trim()) return;
    router.push(`/san-pham/tim-kiem?keyword=${encodeURIComponent(keyword)}`);
  };

  return (
    <>
      {/* Top Bar - Info */}
      <div className="hidden lg:block bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-10">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>T2 - T7: 8:00 - 20:00 | Chủ nhật: Nghỉ</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a
                  href="tel:0346636399"
                  className="hover:text-blue-200 transition-colors"
                >
                  0346636399 {"  | "}
                </a>
                <Phone className="w-4 h-4" />
                <a
                  href="tel:0879393955"
                  className="hover:text-blue-200 transition-colors"
                >
                  0879393955
                </a>
              </div>
              {/* Website */}
              <div className="flex items-center gap-2 min-w-[160px]">
                <Globe className="text-white flex-shrink-0" />
                <a
                  href="https://camdonhuttan.com"
                  target="_blank"
                  className="hover:underline truncate sm:whitespace-normal"
                >
                  camdonhuttan.com
                </a>
              </div>

              {/* Fanpage */}
              <div className="flex items-center gap-2 min-w-[140px]">
                <Facebook className="text-white flex-shrink-0" />
                <a
                  href="https://www.facebook.com/camdouytincantho"
                  target="_blank"
                  className="hover:underline truncate sm:whitespace-normal"
                >
                  Cầm đồ Nhựt Tân Cần Thơ
                </a>
              </div>
            </div>
            <div className="text-xs opacity-90">
              Địa điểm đáng tin cậy của bạn tại Cần thơ
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`w-full bg-white sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "shadow-lg" : "shadow-md"
        }`}
      >
        <div className=" mx-auto">
          <div className="flex items-center justify-around px-4 lg:px-6 py-3 lg:py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-sm opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                <Image
                  src="/logo.png"
                  alt="Logo Nhựt Tân Store"
                  width={52}
                  height={52}
                  className="rounded-full object-contain relative z-10 ring-2 ring-blue-100 group-hover:ring-blue-300 transition-all duration-300"
                  priority
                />
              </div>
              <div className="">
                <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Nhựt Tân Store
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  Laptop - Điện thoại - Xe máy Cần Thơ
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item, i) => {
                const isActive = pathname === item.path;

                return (
                    <Link
                        key={i}
                        href={item.path}
                        className={`relative px-3 py-2 flex items-center gap-2 font-medium rounded-lg transition-all duration-300 group
        ${
                            isActive
                                ? "text-blue-700"
                                : "text-blue-600 hover:text-blue-600"
                        }`}
                    >
        <span
            className={`transition-transform duration-300 ${
                isActive ? "scale-110" : "group-hover:scale-110"
            }`}
        >
          {item.icon}
        </span>

                      <span>{item.title}</span>

                      {/* underline */}
                      <span
                          className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300
          ${
                              isActive
                                  ? "w-3/4 bg-blue-700"
                                  : "w-0 bg-blue-600 group-hover:w-3/4"
                          }`}
                      />
                    </Link>
                );
              })}
              {/* Search Bar - Desktop + Mobile */}
              <div className="flex-1 px-4 lg:px-6 my-2 lg:my-0">
                <div className="relative w-full max-w-full lg:max-w-md mx-auto">
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSearch();
                    }}
                    placeholder="Tìm laptop, điện thoại, xe máy..."
                    className="w-full py-2.5 pl-4 pr-10 rounded-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300 text-gray-700 shadow-sm hover:shadow-md"
                  />
                  <button
                    onClick={handleSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <svg
                      className="w-5 h-5 text-gray-500 hover:text-blue-600 transition-colors"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-4.35-4.35m0 0A7.65 7.65 0 1010.3 18.7a7.65 7.65 0 006.35-3.05z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </nav>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Location Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsLocationOpen(!isLocationOpen)}
                  onMouseEnter={() => setIsLocationOpen(true)}
                  onMouseLeave={() => setIsLocationOpen(false)}
                  className="hidden md:flex items-center gap-2 px-4 py-2 text-gray-700 font-medium rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 group"
                >
                  <MapPinCheckInside className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform duration-300" />
                  <span>Địa chỉ</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                      isLocationOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Desktop Dropdown */}
                <div
                  onMouseEnter={() => setIsLocationOpen(true)}
                  onMouseLeave={() => setIsLocationOpen(false)}
                  className={`hidden md:block absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 transform origin-top ${
                    isLocationOpen
                      ? "opacity-100 visible scale-100"
                      : "opacity-0 invisible scale-95"
                  }`}
                >
                  <div className="p-2">
                    <a
                      href="https://www.google.com/maps/place/102+%C4%90.+3+Th%C3%A1ng+2,+Xu%C3%A2n+Kh%C3%A1nh,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1,+Vi%E1%BB%87t+Nam/@10.0296411,105.7618241,15z/data=!4m6!3m5!1s0x31a088231748c1ed:0x349b82a37881e8e7!8m2!3d10.0296413!4d105.7721239!16s%2Fg%2F11q2nfrwt_?entry=ttu&g_ep=EgoyMDI1MTIwMS4wIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 rounded-lg hover:bg-blue-50 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors duration-300">
                          <MapPinCheckInside className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                            Cơ sở 1
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            102 Đường 3/2, P. Xuân Khánh, Q. Ninh Kiều, Cần Thơ
                          </div>
                        </div>
                      </div>
                    </a>
                    <a
                      href="https://www.google.com/maps/place/NH%E1%BB%B0T+T%C3%82N/@10.0120482,105.7598677,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhB-awAwl2Xhpb3pJP1GsTwT!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAG0ilSwGUkpiD8fzyieMsou8B0jChJvxFENAzgftS02Bkqk9LzSTQKESsZ1qSMivF3iRFl0CM385YZezgXIbTNnnNMM5LoYCu0biXBwcODvRRdQqmvyGXBypPmex3V45G6bn1YQZTjZa-EZ3Tjl1%3Dw114-h86-k-no!7i1276!8i956!4m10!1m2!2m1!1zNTU1IMSQxrDhu51uZyAzMC80LCBQLiBIxrBuZyBM4bujaSwgUS4gTmluaCBLaeG7gXUsIEPhuqduIFRoxqE!3m6!1s0x31a089de6dc70b0b:0x197ee1e2d24b37b7!8m2!3d10.0119457!4d105.7599655!10e5!16s%2Fg%2F11vz5_gsm0?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 rounded-lg hover:bg-blue-50 transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 group-hover:bg-red-200 transition-colors duration-300">
                          <MapPinCheckInside className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                            Cơ sở 2
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            555 Đường 30/4, P. Hưng Lợi, Q. Ninh Kiều, Cần Thơ
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              {/* Account Button */}
              <Link href="/login" className="hidden md:block">
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <UserCircle className="w-5 h-5" />
                  <span>Tài khoản</span>
                </button>
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 active:scale-95 transition-all duration-300"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMenuOpen ? "max-h-screen" : "max-h-0"
          }`}
        >
          <div className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
            <nav className="px-4 py-4 space-y-1">
              {menuItems.map((item, i) => (
                <Link
                  key={i}
                  href={item.path}
                  className="block px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </Link>
              ))}

              {/* Mobile Locations */}
              <div className="pt-2 mt-2 border-t border-gray-200">
                <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">
                  Địa chỉ cửa hàng
                </div>
                <a
                  href="https://www.google.com/maps/place/102+%C4%90.+3+Th%C3%A1ng+2,+Xu%C3%A2n+Kh%C3%A1nh,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1,+Vi%E1%BB%87t+Nam/@10.029714,105.7618321,15z/data=!3m1!4b1!4m6!3m5!1s0x31a0882319fd97af:0xb56eee1633763521!8m2!3d10.0297142!4d105.7721319!16s%2Fg%2F11vkgg2mn6?entry=ttu&g_ep=EgoyMDI1MTIwMS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-3 text-sm text-gray-600 rounded-lg hover:bg-blue-50 transition-all duration-300"
                >
                  <div className="font-medium text-gray-800"> Cơ sở 1</div>
                  <div className="mt-1">102 Đường 3/2, Xuân Khánh</div>
                </a>
                <a
                  href="https://www.google.com/maps/place/NH%E1%BB%B0T+T%C3%82N/@10.011951,105.7573906,751m/data=!3m2!1e3!4b1!4m6!3m5!1s0x31a089de6dc70b0b:0x197ee1e2d24b37b7!8m2!3d10.0119457!4d105.7599655!16s%2Fg%2F11vz5_gsm0?entry=ttu&g_ep=EgoyMDI1MTIwMS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-3 text-sm text-gray-600 rounded-lg hover:bg-blue-50 transition-all duration-300"
                >
                  <div className="font-medium text-gray-800"> Cơ sở 2</div>
                  <div className="mt-1">555 Đường 30/4, Hưng Lợi</div>
                </a>
              </div>

              {/* Mobile Account */}
              <Link
                href="/login"
                className="block mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300">
                  <UserCircle className="w-5 h-5" />
                  Đăng nhập
                </button>
              </Link>
            </nav>
          </div>
        </div>
      </header>
      {/* Search Bar - Mobile */}
      <div className="lg:hidden px-4 py-3 bg-white border-b border-gray-200">
        <div className="relative w-full">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
            placeholder="Tìm sản phẩm, laptop, điện thoại..."
            className="w-full py-2.5 pl-4 pr-10 rounded-full border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-300 text-gray-700 shadow-sm hover:shadow-md"
          />
          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <svg
              className="w-5 h-5 text-gray-500 hover:text-blue-600 transition-colors"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.65 7.65 0 1010.3 18.7a7.65 7.65 0 006.35-3.05z"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}

export default Header;
