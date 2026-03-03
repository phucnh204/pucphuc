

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


  return (
    <>
      <div className="flex flex-col min-h-screen bg-gray-50">

        <h1 className="sr-only">
          Laptop Cần Thơ, Điện Thoại Cần Thơ | PucPhuc
        </h1>


        <section aria-label="Danh mục Điện thoại">
          <DienThoai />
        </section>

        <section aria-label="Danh mục Laptop">
          <LapTop />
        </section>





        {/*<section aria-label="Danh mục Xe máy ô tô">*/}
        {/*  <XeMayOTo />*/}
        {/*</section>*/}



        {/* Utility Components */}
        <ScrollToTopButton />
        <ChatBox />
      </div>
    </>
  );
}
