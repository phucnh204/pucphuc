"use client";

import React, { useState, useEffect } from "react";
import {
  MapPinCheckInside,
  ChevronDown,
  UserCircle,
  Menu,
  X,
  Phone,
  Clock,
  Facebook,
  Globe, Info, ShieldCheck, Package, Laptop, ChevronRight, Smartphone, Monitor, Gift, Truck, List
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import {useCategories} from "@/app/hooks/useCategories";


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

  // const [menuItems, setMenuItems] = useState<MenuItem[]>([
  //   // {
  //   //   title: "Giới thiệu",
  //   //   path: "/gioi-thieu",
  //   //   icon: <Info className="w-4 h-4" />,
  //   // },
  //   {
  //     title: "Laptop",
  //     path: "http://localhost:3000/san-pham/laptop",
  //     icon: <Laptop className="w-4 h-4" />,
  //   },
  //   {
  //     title: "Điện thoại/Ipad",
  //     path: "/tra-cuu-bao-hanh",
  //     icon: <Phone className="w-4 h-4" />,
  //   },
  // ]);

  const { data: categories, isLoading, isError } = useCategories();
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
                  src="/logo_pucphuc.png"
                  alt="Logo"
                  width={52}
                  height={52}
                  className="rounded-full object-contain relative z-10 ring-2 ring-blue-100 group-hover:ring-blue-300 transition-all duration-300"
                  priority
                />
              </div>
              <div className="">
                <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  PucPhuc
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  Laptop - Điện thoại  Cần Thơ
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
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

              {/* Account Button */}
              <Link href="/logisfsfn" className="hidden md:block">
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300">
                  <Phone className="w-5 h-5" />
                  <span>0989 861 548</span>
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
                href="/loffsgin"
                className="block mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300">
                  <UserCircle className="w-5 h-5" />
                 0989 861 548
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
