"use client";
import Image from "next/image";

export default function GallerySection() {
  const gallery = [
    { id: 1, image: "/images/kh.png", caption: "Khách hàng" },
    {
      id: 2,
      image: "/images/ban-hieu.png",
      caption: "102 Đường 3/2, P. Xuân Khánh, Q. Ninh Kiều, Cần Thơ",
    },
    {
      id: 3,
      image: "/images/ban-hieu-2.png",
      caption: "555 Đường 30/4, P. Hưng Lợi, Q. Ninh Kiều, Cần Thơ",
    },
    {
      id: 4,
      image: "/images/khong-gian.png",
      caption: "Không gian cửa hàng rộng rãi, thoáng mát",
    },
    // { id: 5, image: "/images/gallery5.jpg", caption: "Khách hàng quay lại tái khám định kỳ" },
    // { id: 6, image: "/images/gallery6.jpg", caption: "Buổi hội thảo chăm sóc sức khỏe" },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 ">
        <div className=" pb-5 flex items-center justify-center">
          <h2 className="text-3xl text-center font-extrabold text-gray-900 tracking-tight mb-1">
            Cửa hàng Nhựt Tân
          </h2>

          
        </div>
        <div className="grid grid-cols-2  lg:grid-cols-4 gap-6">
          {gallery.map((item) => (
            <div
              key={item.id}
              className="relative group overflow-hidden rounded-2xl shadow-md"
            >
              <Image
                src={item.image}
                alt={item.caption}
                width={400}
                height={300}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                <p className="text-white text-lg font-semibold px-3">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
