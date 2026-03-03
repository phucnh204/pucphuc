"use client";

import { useState, useMemo } from "react";
import { Post } from "@/app/hooks/usePosts";
import CommonLayout from "@/components/layout-quan-ly/MainLayout";
import {
  Table,
  Button,
  Popconfirm,
  message,
  Input,
  Space,
  Tag,
  Image,
  Card,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axiosAdmin from "@/app/libs/axiosConfig";
import PostModal from "./Modal/PostModal";
import { useUserRole } from "@/app/hooks/useUserRole";
import { ColumnsType } from "antd/es/table";

export default function PostPage() {
  const role = useUserRole(); // ✔ Lấy role trực tiếp
  const queryClient = useQueryClient();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [searchText, setSearchText] = useState("");

  /** Fetch posts */
  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await axiosAdmin.get("/posts");
      return res.data;
    },
    enabled: !!role, // chỉ fetch khi role đã có
  });
   /** Filter bài viết */
  const filteredPosts = useMemo(
    () =>
      posts.filter(
        (post) =>
          post.title.toLowerCase().includes(searchText.toLowerCase()) ||
          post.url.toLowerCase().includes(searchText.toLowerCase())
      ),
    [posts, searchText]
  );

  /** Hiển thị loading khi chưa có role */
  if (!role) {
    return (
      <CommonLayout role="staff">
        <div className="p-6">Đang tải...</div>
      </CommonLayout>
    );
  }

  /** Modal */
  const handleOpenModal = (post?: Post) => {
    setEditingPost(post ?? null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingPost(null);
    setIsModalOpen(false);
  };

  const handleSavePost = async (values: {
    title: string;
    url: string;
    content?: string;
    image: string;
  }) => {
    try {
      if (editingPost) {
        await axiosAdmin.patch(`/posts/${editingPost.id}`, values);
        message.success("Cập nhật bài viết thành công!");
      } else {
        await axiosAdmin.post("/posts", values);
        message.success("Thêm bài viết mới thành công!");
      }
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      handleCloseModal();
    } catch (err) {
      console.error(err);
      message.error("Có lỗi xảy ra. Vui lòng thử lại!");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axiosAdmin.delete(`/posts/${id}`);
      message.success("Đã xóa bài viết thành công!");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    } catch (err) {
      console.error(err);
      message.error("Xóa thất bại. Vui lòng thử lại!");
    }
  };

 

  /** Columns */
  const columns: ColumnsType<Post> = [
  {
    title: "Hình ảnh",
    key: "image",
    width: 120,
    render: (_: any, record: Post) =>
      record.image ? (
        <Image
          src={`${process.env.NEXT_PUBLIC_API_URL}${record.image}`}
          alt={record.title}
          width={80}
          height={60}
          style={{ objectFit: "cover", borderRadius: 8 }}
          preview={{ mask: <EyeOutlined style={{ fontSize: 20 }} /> }}
        />
      ) : (
        <div className="w-20 h-15 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs">
          No Image
        </div>
      ),
  },
  {
    title: "Tiêu đề",
    dataIndex: "title",
    key: "title",
    ellipsis: true,
    render: (text: string) => (
      <span className="font-medium text-gray-800">{text}</span>
    ),
  },
  {
    title: "Đường dẫn",
    key: "url",
    ellipsis: true,
    render: (_: any, record: Post) => (
      <a
        href={record.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 hover:underline"
      >
        {record.url}
      </a>
    ),
  },
  {
    title: "Ngày tạo",
    dataIndex: "date",
    key: "date",
    width: 130,
    render: (date?: string) =>
      date ? (
        <Tag color="blue">{new Date(date).toLocaleDateString("vi-VN")}</Tag>
      ) : (
        <Tag color="default">Chưa có</Tag>
      ),
  },
  {
    title: "Hành động",
    key: "action",
    width: 150,
    fixed: "right" as const, // ép kiểu để TS không báo lỗi
    render: (_: any, record: Post) => (
      <Space size="small">
        <Button
          type="primary"
          icon={<EditOutlined />}
          size="small"
          onClick={() => handleOpenModal(record)}
        >
          Sửa
        </Button>
        <Popconfirm
          title="Xác nhận xóa"
          description={`Bạn có chắc muốn xóa bài viết "${record.title}"?`}
          onConfirm={() => handleDelete(record.id)}
          okText="Xóa"
          cancelText="Hủy"
          okButtonProps={{ danger: true }}
        >
          <Button danger icon={<DeleteOutlined />} size="small">
            Xóa
          </Button>
        </Popconfirm>
      </Space>
    ),
  },
];

  return (
    <CommonLayout role={role}>
     
        <div className="shadow-lg p-2">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 mb-1">
                Quản lý bài viết
              </h1>
              <p className="text-gray-500 text-sm">
                Tổng số:{" "}
                <span className="font-semibold text-blue-600">{posts.length}</span>{" "}
                bài viết
              </p>
            </div>

            <Space wrap>
              <Input
                placeholder="Tìm kiếm theo tiêu đề hoặc URL..."
                prefix={<SearchOutlined className="text-gray-400" />}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 280 }}
                allowClear
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                size="large"
                onClick={() => handleOpenModal()}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Thêm bài viết mới
              </Button>
            </Space>
          </div>

          {/* Table */}
          <Table
            columns={columns}
            dataSource={filteredPosts}
            rowKey="id"
            loading={isLoading}
            pagination={{
              pageSize: 10,
              // showSizeChanger: true,
              showTotal: (total) => `Tổng ${total} bài viết`,
              // pageSizeOptions: ["10", "20", "50"],
            }}
            scroll={{ x: 1000 }}
            locale={{
              emptyText: searchText
                ? "Không tìm thấy bài viết nào"
                : "Chưa có bài viết nào",
            }}
          />
        </div>

        {/* Modal */}
        <PostModal
          open={isModalOpen}
          post={editingPost}
          onClose={handleCloseModal}
          onFinish={handleSavePost}
        />

        {/* Điiểu chuinhr FE,BE */}
      
    </CommonLayout>
  );
}
