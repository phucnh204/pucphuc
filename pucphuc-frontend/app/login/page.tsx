"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "../libs/axiosConfig";
import { User, Lock, Loader2 } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (e.currentTarget.name === "username") {
        passwordRef.current?.focus(); // Enter từ username → password
      } else if (e.currentTarget.name === "password") {
        if (form.username && form.password) handleLogin(); // Enter từ password → login nếu đầy đủ
      }
    }
  };

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      setError("Vui lòng điền đầy đủ thông tin");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const res = await axiosInstance.post("/auth/login", form);
      const { access_token, refresh_token, user } = res.data;

      sessionStorage.setItem("access_token", access_token);
      sessionStorage.setItem("refresh_token", refresh_token);
      sessionStorage.setItem(
        "user",
        JSON.stringify({ id: user.id, username: user.username, role: user.role, fullname: user.fullname })
      );

      router.push(user.role === "admin" ? "/pages/product" : "/pages/product");
    } catch (err: any) {
      setError(err.response?.data?.message || "Đăng nhập thất bại, thử lại sau");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-blue-50 to-blue-100 px-4">
      <div className="bg-white shadow-2xl w-full max-w-sm p-10 relative overflow-hidden ">
        {/* Background decor */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-100 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-100 rounded-full opacity-50 blur-3xl"></div>

        {/* Logo + Title */}
        <div className="flex flex-col items-center mb-8 relative z-10">
          <img
            src="/logo.png"
            alt="Nhựt Tân Store"
            className="w-24 h-24 object-contain rounded-full mb-4 shadow-lg"
          />
          <h2 className="text-3xl font-extrabold text-gray-800 text-center">Nhựt Tân Store</h2>
          <p className="text-gray-500 text-sm mt-1">Đăng nhập để tiếp tục</p>
        </div>

        {/* Form */}
        <div className="space-y-5 relative z-10">
          <div className="relative">
            <User className="absolute left-4 top-3 text-gray-400 transition-colors duration-200" size={20} />
            <input
              type="text"
              name="username"
              placeholder="Tên đăng nhập"
              value={form.username}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              className="w-full pl-12 pr-4 py-3  focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition outline-none shadow-sm hover:shadow-md"
              autoFocus
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-3 text-gray-400 transition-colors duration-200" size={20} />
            <input
              type="password"
              name="password"
              placeholder="Mật khẩu"
              value={form.password}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              ref={passwordRef}
              className="w-full pl-12 pr-4 py-3  focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition outline-none shadow-sm hover:shadow-md"
            />
          </div>

          

          {error && (
            <p className="text-red-500 text-sm text-center animate-pulse">{error}</p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 cursor-pointer text-white py-3  font-semibold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-blue-600 active:scale-95 transition-all duration-200 disabled:opacity-70"
          >
            {loading && <Loader2 className="animate-spin h-5 w-5" />}
            Đăng nhập
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-400 text-xs relative z-10">
          © 2025 Nhựt Tân Store
        </div>
      </div>
    </div>
  );
}
