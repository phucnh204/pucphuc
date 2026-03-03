"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation"; // 🔹 Next.js hook để lấy path hiện tại
import { Columns2 } from "lucide-react";
import { adminMenu, commonMenu, staffMenu } from "@/app/constants/menu";

interface SidebarProps {
  role: "admin" | "staff";
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
}

export default function Sidebar({ role, collapsed, setCollapsed }: SidebarProps) {
  const menus = role === "admin" ? [...commonMenu, ...adminMenu] : [...commonMenu, ...staffMenu];
  const pathname = usePathname(); // path hiện tại
  const [active, setActive] = useState(pathname);

  useEffect(() => {
    setActive(pathname); // đồng bộ khi route thay đổi
  }, [pathname]);

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } h-screen fixed top-0 left-0 flex flex-col transition-all duration-300
         bg-gradient-to-b from-blue-400 via-blue-400 to-blue-700 text-white shadow-lg`}
    >
      {/* Collapse/Expand button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="cursor-pointer absolute -right-4 top-4 w-8 h-8 bg-white text-blue-900 rounded-full flex items-center justify-center shadow-md hover:bg-blue-100 transition-all duration-300"
      >
        <Columns2 />
      </button>

      {/* Logo */}
      <div className={`flex items-center gap-3 px-4 py-4 ${collapsed ? "justify-center" : ""}`}>
        <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-blue-400 via-blue-500 to-blue-600 flex items-center justify-center shadow-md">
          <img className="w-10 h-10 rounded-full object-cover" src="/logo.png" alt="Logo" />
        </div>
        {!collapsed && <span className="text-lg font-semibold">Nhựt Tân Store</span>}
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto space-y-2 px-1">
        {menus.map((item) => {
          const isActive = pathname === item.href; // check menu active
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setActive(item.href)} // 🔹 khi click set active
              className={`flex items-center gap-3 px-4 py-3 rounded text-sm font-medium
                         transition-all duration-200
                         ${isActive ? "bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 shadow-lg" : "hover:bg-gradient-to-r hover:from-blue-600 hover:via-blue-500 hover:to-blue-400"}
                         ${collapsed ? "justify-center" : ""}`}
            >
              {item.icon}
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="text-gray-200 text-xs px-4 py-2 text-center">
          © 2025 Nhựt Tân Store
        </div>
      )}
    </aside>
  );
}
