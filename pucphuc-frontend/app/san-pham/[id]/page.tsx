"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axiosInstance from "@/app/libs/axiosConfig";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Gift, Info, Layers, Tag } from "lucide-react";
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

  if (loading) return <Loading />;
  if (!product) return null;

  const uniqueImages =
      product?.images?.filter(
          (img: any, index: number, self: any[]) =>
              index === self.findIndex((t) => t.url === img.url)
      ) || [];

  return (
      <div className="bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl p-6">

          {/* ================= IMAGE SECTION ================= */}
          <div className="space-y-4">

            {/* MAIN IMAGE */}
            <Swiper
                modules={[Navigation, Thumbs]}
                thumbs={{ swiper: thumbsSwiper }}
                slidesPerView={1}
                spaceBetween={10}
                className="rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              {uniqueImages.map((img: any, idx: number) => (
                  <SwiperSlide key={idx}>
                    <div className="relative group overflow-hidden">
                      <img
                          src={img.url}
                          alt={`${product.name} ${idx + 1}`}
                          className="
              w-full
              h-[350px]
              sm:h-[450px]
              object-contain
              p-4
              transition-transform
              duration-500
              ease-in-out
              group-hover:scale-110
              active:scale-110
            "
                      />
                    </div>
                  </SwiperSlide>
              ))}
            </Swiper>

            {/* THUMBNAIL */}
            <Swiper
                onSwiper={setThumbsSwiper}
                modules={[Thumbs]}
                slidesPerView={Math.min(uniqueImages.length, 6)}
                spaceBetween={10}
                watchSlidesProgress
                breakpoints={{
                  0: { slidesPerView: 6 },
                  640: { slidesPerView: 6 },
                  1024: { slidesPerView: 6 },
                }}
            >
              {uniqueImages.map((img: any, idx: number) => (
                  <SwiperSlide key={idx}>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden cursor-pointer border border-gray-200 hover:border-orange-500 transition-all">
                      <img
                          src={img.url}
                          alt={`thumb ${idx}`}
                          className="w-full h-full object-cover"
                      />
                    </div>
                  </SwiperSlide>
              ))}
            </Swiper>

          </div>
          {/* ================= INFO SECTION ================= */}
          <div className="space-y-8">

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 border-b border-orange-200 pb-4">
              {product.name}
            </h1>

            {/* PRICE BOX */}
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 space-y-4">

              <div className="flex items-baseline gap-4">
                <p className="text-4xl font-bold text-orange-600">
                  {product.price.toLocaleString()}₫
                </p>

                {product.old_price && (
                    <span className="text-gray-400 line-through text-lg">
                  {product.old_price.toLocaleString()}₫
                </span>
                )}
              </div>

              {product.discount && (
                  <div className="inline-block bg-orange-500 text-white text-sm font-semibold px-3 py-1 rounded-lg">
                    Tiết kiệm {product.discount}%
                  </div>
              )}


            </div>

            {/* BASIC INFO */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100 text-sm">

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
                    <strong>Quà tặng:</strong> {product.gift}
                  </p>
              )}
            </div>

            {/* DETAILS */}
            {product.details?.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
                    <Info className="w-4 h-4 text-orange-500" />
                    Chi tiết sản phẩm
                  </h2>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                    {product.details.map((d: any, idx: number) => (
                        <li
                            key={idx}
                            className="flex items-start gap-3 border-b border-gray-100 pb-2 last:border-b-0"
                        >
                          <span className="mt-2 w-2 h-2 rounded-full bg-orange-400 flex-shrink-0" />
                          <div>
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

            {/* DESCRIPTION */}
            {product.description && (
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-3">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Mô tả sản phẩm
                  </h2>
                  <p className="text-gray-700 leading-relaxed">
                    {product.description}
                  </p>
                </div>
            )}
          </div>
        </div>
      </div>
  );
}