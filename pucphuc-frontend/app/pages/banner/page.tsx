"use client";

import { useState, useMemo } from "react";
import CommonLayout from "@/components/layout-quan-ly/MainLayout";
import BannerModal, { BannerFormValues } from "./Modal/BannerModal";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axiosAdmin from "@/app/libs/axiosAdmin";
import { Table, Button, Space, Image, Card, Row, Col, Statistic, Divider, Modal } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import { useUserRole } from "@/app/hooks/useUserRole";
import { notifyAction } from "@/app/libs/notify";

export interface Banner {
  id: number;
  title: string;
  image: string;
  createdAt: string;
}

export default function BannerPage() {
  const role = useUserRole();
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  const { data: banners = [], isLoading } = useQuery<Banner[]>({
    queryKey: ["banners"],
    queryFn: async () => {
      const res = await axiosAdmin.get("/banners");
      return res.data.map((b: Banner) => ({
        ...b,
        image: b.image.startsWith("http") ? b.image : `${process.env.NEXT_PUBLIC_STATIC_URL}${b.image}`,
      }));
    },
  });

  const stats = useMemo(() => {
    const total = banners.length;
    const totalWithImage = banners.filter(b => b.image).length;
    return { total, totalWithImage };
  }, [banners]);

  const handleOpenModal = (banner?: Banner) => {
    setEditingBanner(banner ?? null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingBanner(null);
    setIsModalOpen(false);
  };

  const handleSave = async (values: BannerFormValues) => {
    try {
      if (editingBanner) {
        await axiosAdmin.patch(`/banners/${editingBanner.id}`, values);
        notifyAction("banner", "Cập nhật", true);
      } else {
        await axiosAdmin.post("/banners", values);
        notifyAction("banner", "Thêm", true);
      }
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      handleCloseModal();
    } catch (err) {
      console.error(err);
      notifyAction("banner", editingBanner ? "Cập nhật" : "Thêm", false);
    }
  };

  const handleDelete = async (id: number) => {
    Modal.confirm({
      title: "Xác nhận xóa",
      content: "Bạn có chắc muốn xóa banner này?",
      okText: "Xóa",
      okType: "danger",
      cancelText: "Hủy",
      onOk: async () => {
        try {
          await axiosAdmin.delete(`/banners/${id}`);
          notifyAction("banner", "Xóa", true);
          queryClient.invalidateQueries({ queryKey: ["banners"] });
        } catch (err) {
          console.error(err);
          notifyAction("banner", "Xóa", false);
        }
      },
    });
  };

  const columns = [
    {
      title: "Hình ảnh",
      key: "image",
      render: (_: any, record: Banner) =>
        record.image ? (
          <Image
            src={record.image}
            alt={record.title}
            width={140}
            height={80}
            style={{ objectFit: "cover", borderRadius: 8, cursor: "pointer", transition: "transform 0.2s" }}
            preview={{ mask: <EyeOutlined style={{ fontSize: 22, color: "#fff" }} /> }}
          />
        ) : (
          <div className="w-36 h-20 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-sm">
            No Image
          </div>
        ),
    },
    { title: "Tiêu đề", dataIndex: "title", key: "title" },
    {
      title: "Ngày tạo",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) => new Date(date).toLocaleString("vi-VN"),
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: any, record: Banner) => (
        <Space size="middle">
          <Button
            type="default"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
            style={{ borderRadius: 6 }}
          >
            Sửa
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
            style={{ borderRadius: 6 }}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  if (!role) return <p>Loading...</p>;

  return (
    <CommonLayout role={role}>
      <div className="space-y-6">
        

        {/* Danh sách Banner */}
        <Card>
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold">Quản lý Banner</h1>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()} style={{ borderRadius: 6 }}>
              Thêm Banner
            </Button>
          </div>

          <Table
            rowKey="id"
            columns={columns}
            dataSource={banners}
            loading={isLoading}
            pagination={{ pageSize: 10 }}
            bordered
            scroll={{ x: "max-content" }}
          />
        </Card>
      </div>

      {/* Modal Banner */}
      <BannerModal
        open={isModalOpen}
        banner={editingBanner}
        onClose={handleCloseModal}
        onFinish={handleSave}
      />
    </CommonLayout>
  );
}
