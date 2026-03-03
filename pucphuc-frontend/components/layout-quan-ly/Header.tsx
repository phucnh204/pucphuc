"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { UserCircle, ChevronDown, LogOut, Settings, Bell, User2Icon, UserCog } from "lucide-react";
import ProfileModal from "./ModalProfile/ProfileModal";

interface UserData {
  id: number;
  username: string;
  email: string;
  role: "admin" | "staff";
  avatar?: string;
  fullname: string;
}

export default function Header({ role }: { role: "admin" | "staff" }) {
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Click outside closes dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    sessionStorage.clear();
    router.push("/login");
  };

  const handleOpenProfile = () => {
    setProfileModalOpen(true);
    setDropdownOpen(false);
  };

  const handleUpdateSuccess = () => {
    const storedUser = sessionStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  };

  return (
    <>
      <header className="w-full sticky top-0 z-50 bg-gradient-to-r from-gray-200 to-gray-300 shadow-md border-b border-blue-400/20">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
          {/* LEFT */}
          <div className="flex flex-col ">
            <h1 className="text-lg font-semibold tracking-wide">
              {role === "admin"
                ? "Bảng điều khiển Admin"
                : "Bảng điều khiển Nhân viên"}
            </h1>

            {user && (
              <p className="text-sm opacity-50">
                {user.role === "admin" ? "Quản trị viên" : "Nhân viên"} •{" "}
                {user.fullname}
              </p>
            )}
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            {/* Notification */}
            <button className="relative p-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition active:scale-95">
              <Bell className="w-5 h-5 " />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Settings */}
            <button
              onClick={() => setProfileModalOpen(true)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm transition active:scale-95"
            >
              <Settings className="w-5 h-5 " />
            </button>

            {/* Avatar + Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2  cursor-pointer backdrop-blur-sm px-3 py-1.5  transition active:scale-95"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    className="w-9 h-9 rounded-full object-cover border-white shadow"
                  />
                ) : (
                  <UserCog className="w-5 h-5 /80" />
                )}

                <span className=" font-medium">{user?.username}</span>

                <ChevronDown
                  className={`w-4 h-4  transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* DROPDOWN */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-60 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 animate-dropdown z-50">
                  {/* Info */}
                  <div className="px-4 py-2 border-b">
                    <p className="font-semibold text-gray-800">
                      {user?.username}
                    </p>
                    <p className="text-sm text-gray-500 truncate">
                      {user?.email}
                    </p>
                  </div>

                  {/* Profile */}
                  <button
                    onClick={handleOpenProfile}
                    className="flex items-center gap-2 w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 transition active:scale-[0.98]"
                  >
                    <UserCircle className="w-4 h-4" />
                    Thông tin cá nhân
                  </button>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-4 py-3 text-left text-white 
                         bg-gradient-to-r from-red-500 to-red-400 hover:opacity-90 rounded-b-xl 
                         transition active:scale-[0.98]"
                  >
                    <LogOut className="w-4 h-4" />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Profile Modal */}
      {user && (
        <ProfileModal
          open={profileModalOpen}
          onClose={() => setProfileModalOpen(false)}
          userId={user.id}
          onUpdateSuccess={handleUpdateSuccess}
        />
      )}
    </>
  );
}
