"use client";
import Footer from "../Footer/Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
  role: "admin" | "staff";
}

export default function CommonLayout({ children, role }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar role={role} collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Nội dung chính */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        <Header role={role} />
        <main className="flex-1 p-4">{children}</main>
        {/* <Footer /> */}
      </div>
    </div>
  );
}
