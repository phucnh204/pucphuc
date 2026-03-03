"use client";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white">
      <Spin
        indicator={<LoadingOutlined style={{ fontSize: 48, color: "#1677ff" }} spin />}
      />
      <p className="mt-4 text-gray-600 text-sm tracking-wide animate-pulse">
        Đang tải nội dung, vui lòng chờ...
      </p>
    </div>
  );
}
