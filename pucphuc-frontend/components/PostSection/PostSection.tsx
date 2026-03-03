"use client";
import { Facebook, ExternalLink, Calendar } from "lucide-react";
import React from "react";
import { usePosts } from "@/app/hooks/usePosts";

export default function PostSection() {
  const { posts, loading, error } = usePosts();

  if (loading)
    return (
      <p className="text-gray-500 text-center py-4 animate-pulse">
        Đang tải bài viết...
      </p>
    );
  if (error)
    return (
      <p className="text-red-500 text-center py-4">
        {error}
      </p>
    );

  return (
    <div className="relative w-full sm:w-[250px] lg:w-80 rounded-2xl bg-white shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center gap-2 -mt-1 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 font-semibold px-4 py-3 border-b border-blue-100 rounded-t-2xl">
        <Facebook className="w-5 h-5 text-blue-600" />
        <span className="text-sm sm:text-base">Bài viết từ Facebook</span>
      </div>

      {/* Danh sách bài viết */}
      <ul className="px-2 py-3 space-y-3 overflow-y-auto max-h-[300px] sm:max-h-96 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none]">
        {posts.map((post, index) => (
          <li key={index}>
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 bg-gray-50 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 rounded-xl p-2 lg:p-1 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1"
            >
              {/* Hình ảnh */}
              <div className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-shadow duration-300">
                <img
                  src={`${process.env.NEXT_PUBLIC_API_URL}${post.image}`}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Nội dung */}
              <div className="flex-1 flex flex-col justify-between">
                <h3 className="text-xs sm:text-sm font-medium text-gray-800 group-hover:text-blue-600 line-clamp-2">
                  {post.title}
                </h3>
                <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                  <Calendar className="w-3 h-3" />
                  <span>{post.date}</span>
                </div>
              </div>

              {/* External link */}
              <ExternalLink className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200 mt-1" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
