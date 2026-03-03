"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import anh_laptop from "@/public/images/23a4110c28bba4e5fdaa.jpg";

export default function WebsiteIntroSection() {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const alreadyShown = localStorage.getItem("popupShown");
    if (!alreadyShown) {
      const timer = setTimeout(() => setShowPopup(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    setShowPopup(false);
    localStorage.setItem("popupShown", "true");
  };

  const visitWebsite = () => {
    window.open("https://nhuttanstore.com", "_blank");
    closePopup();
  };

  return (
    <>
      {/* POPUP */}
      {showPopup && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-fadeIn">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closePopup}
          ></div>

          {/* Popup */}
          <div className="relative max-w-xl w-full bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl animate-scaleIn overflow-hidden">
            {/* Close button */}
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
            >
              <X className="text-white w-5 h-5" />
            </button>

            {/* Colored Background Bubbles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-400/30 blur-3xl rounded-full animate-pulse"></div>
              <div
                className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/30 blur-3xl rounded-full animate-pulse"
                style={{ animationDelay: "0.8s" }}
              ></div>
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 text-center text-white">
              <h2 className="text-3xl font-bold mb-4 leading-snug">
                Chào mừng bạn đến với
                <br />
                <span className="bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                  Nhựt Tân Store
                </span>
              </h2>

              <p className="text-blue-100 text-base mb-6">
                Truy cập website chính thức để xem đầy đủ thông tin sản phẩm.
              </p>

              {/* LAPTOP MOCKUP  */}
              <div className="w-full max-w-md mx-auto mb-6 perspective-1000">
                <div className="bg-gray-900 rounded-2xl border border-gray-600 shadow-2xl relative">
                  {/* Camera và indicator nhỏ */}
                  <div className="flex justify-center pt-2 pb-1 relative z-10">
                    <div className="w-3 h-3 bg-gray-700 rounded-full shadow-inner"></div>
                  </div>

                  {/* Màn hình */}
                  <div className="relative w-full aspect-video bg-black overflow-hidden rounded-xl shadow-inner">
                    <img
                      src={anh_laptop.src}
                      className="object-cover w-full h-50% rounded-xl"
                      alt="Laptop Preview"
                    />
                    {/* Phản chiếu ánh sáng */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 rounded-xl pointer-events-none"></div>
                  </div>

                  {/* Viền dưới chân laptop */}
                  <div className="h-3 bg-gradient-to-b from-gray-500 to-gray-900 rounded-b-2xl shadow-md"></div>

                  {/* Bóng 3D dưới laptop */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-6 bg-black/20 rounded-full blur-2xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.35s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.35s ease-out;
        }
      `}</style>
    </>
  );
}
