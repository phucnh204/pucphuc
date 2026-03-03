"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axiosInstance from "@/app/libs/axiosConfig";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Calendar, Gift, Info, Layers, Tag } from "lucide-react";
import LapTop from "../laptop/page";
import PhuKien from "../phu-kien/page";
import XeMayOTo from "../xe-may-o-to/page";
import DienThoai from "../dien-thoai/page";
import Loading from "@/app/loading";

export default function ProductDetailPage() {
  const params = useParams();
  const { id } = params;

  const [product, setProduct] = useState<any>(null);
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!id) return;

    setProduct(null);
    setLoading(true);

    axiosInstance
      .get(`/products/detail/${id}`)
      .then((res) => setProduct(res.data.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  // if (!product)
  //   return <p className="text-center mt-10 text-gray-500">Đang tải...</p>;

  if (loading) return <Loading />;
  // Thêm vào đầu component, sau khi có product
  const uniqueImages =
    product?.images.filter(
      (img: any, index: number, self: any[]) =>
        index === self.findIndex((t) => t.url === img.url)
    ) || [];
  return (
    <>
      <div className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white">
        {/* Ảnh sản phẩm */}
        <div className="space-y-4">
          {/* Main Swiper */}
          <Swiper
            modules={[Navigation, Thumbs]}
            thumbs={{ swiper: thumbsSwiper }}
            slidesPerView={1}
            spaceBetween={10}
            className="rounded-lg shadow-md bg-white overflow-hidden"
          >
            {uniqueImages.map((img: any, idx: number) => (
              <SwiperSlide key={idx}>
                <img
                  src={img.url}
                  alt={`${product.name} ${idx + 1}`}
                  className="
    w-full 
    h-auto 
    max-h-[500px] 
    object-contain 
    rounded 
    transition-transform 
    duration-300 
    hover:scale-105
  "
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Thumbnail Swiper */}
          <Swiper
            onSwiper={setThumbsSwiper}
            modules={[Thumbs]}
            slidesPerView={Math.min(uniqueImages.length, 6)}
            loop={uniqueImages.length > 1}
            spaceBetween={1}
            watchSlidesProgress
            breakpoints={{
              0: { slidesPerView: 3 },
              640: { slidesPerView: 4 },
              1024: { slidesPerView: 6 },
            }}
            className="py-2"
          >
            {uniqueImages.map((img: any, idx: number) => (
              <SwiperSlide key={idx}>
                <div className="w-20 h-20 rounded-lg overflow-hidden cursor-pointer shadow transition-transform transform hover:ring-1 hover:ring-blue-300">
                  <img
                    src={img.url}
                    alt={`${product.name} thumb ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Thông tin sản phẩm */}
        <div className="flex flex-col justify-start space-y-6">
          <h1 className="text-4xl border-b border-blue-400 font-bold text-gray-800 flex items-center gap-2">
            {/* <Info className="w-6 h-6 text-blue-600" /> */}
            {product.name}
          </h1>

          {/* Giá */}
          <div className="flex items-baseline gap-4">
            <p className="text-3xl font-semibold text-blue-600 flex items-center gap-1">
              {/* <Tag className="w-5 h-5" /> */}
              {product.price.toLocaleString()}₫
            </p>
            {product.discount && (
              <>
                <p className="text-gray-400 line-through">
                  {product.old_price?.toLocaleString()}₫
                </p>
                <span className="text-red-600 font-semibold">
                  {product.discount}% giảm
                </span>
              </>
            )}
          </div>

          {/* Thông tin cơ bản */}
          <div className="grid grid-cols-1 sm:grid-cols-2 shadow p-4 space-y-2 text-gray-700">
            <p className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-gray-500" />
              <strong>Số lượng:</strong> {product.quantity}
            </p>

            <p className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-gray-500" />
              <strong>Danh mục:</strong> {product.category?.name}
            </p>
            {product.gift && (
              <p className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-gray-500" />
                <strong>Quà tặng:</strong> {product.gift} ({product.gift_type})
              </p>
            )}
          </div>

          {/* Chi tiết sản phẩm */}
          {product.details?.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-100 p-6">
                {/* Title */}
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
                  <Info className="w-4.5 h-4.5 text-gray-500" />
                  Chi tiết sản phẩm
                </h2>

                {/* Details */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                  {product.details.map((d: any, idx: number) => (
                      <li
                          key={idx}
                          className="flex items-start gap-3 py-2 border-b border-gray-100 last:border-b-0"
                      >
                        {/* subtle dot */}
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0" />

                        <div className="flex-1 leading-relaxed">
            <span className="font-medium text-gray-800">
              {d.attribute_name}
            </span>
                          <span className="text-gray-500">
              {" "}
                            — {d.attribute_value}
            </span>
                        </div>
                      </li>
                  ))}
                </ul>
              </div>
          )}



          {/* Mô tả */}
          {product.description && (
            <div className="space-y-2 shadow p-4">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
                {/* <Info className="w-5 h-5 text-blue-600" /> */}
                Mô tả sản phẩm
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>
      {/*  Các sản  phầm khác jhikj*/}
      <LapTop />

      <DienThoai />

      <PhuKien />

      <XeMayOTo />
    </>
  );
}
