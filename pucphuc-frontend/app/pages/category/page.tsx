"use client";

import { useState, useMemo } from "react";
import { useUserRole } from "@/app/hooks/useUserRole";
import CommonLayout from "@/components/layout-quan-ly/MainLayout";
import { useCategories, Category } from "@/app/hooks/useCategories";
import { 
  Table, 
  Switch, 
  Button, 
  Modal, 
  Form, 
  Input, 
  Card,
  Space,
  Tag,
  Badge,
  Statistic,
  Row,
  Col,
  Divider,
  Popconfirm
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  AppstoreOutlined,
  SearchOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SaveOutlined,
  InboxOutlined
} from "@ant-design/icons";
import axiosInstance from "@/app/libs/axiosConfig";
import { notifyAction } from "@/app/libs/notify";

export default function CategoryPage() {
  const role = useUserRole();
  const { data: categories = [], refetch, isLoading } = useCategories();
  const [modal, contextHolder] = Modal.useModal();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [form] = Form.useForm();

  // Statistics
  const stats = useMemo(() => {
    const totalCategories = categories.length;
    const activeCategories = categories.filter(c => c.isActive).length;
    const inactiveCategories = totalCategories - activeCategories;
    const totalProducts = categories.reduce((sum, c) => sum + (c.products?.length || 0), 0);

    return { totalCategories, activeCategories, inactiveCategories, totalProducts };
  }, [categories]);

  // Filter categories
  const filteredCategories = useMemo(() => {
    return categories.filter(c => 
      c.name.toLowerCase().includes(searchText.toLowerCase()) ||
      c.slug.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [categories, searchText]);

  if (!role) return <p>Loading...</p>;

  // Toggle isActive
  const handleToggleActive = async (category: Category) => {
    try {
      await axiosInstance.patch(
        `/categories/${category.id}/toggle-active?isActive=${!category.isActive}`
      );
      notifyAction("danh mục", "Cập nhật trạng thái", true);
      refetch();
    } catch (err) {
      console.error(err);
      notifyAction("danh mục", "Cập nhật trạng thái", false);
    }
  };

  // Open modal for add/edit
  const openModal = (category?: Category) => {
    setEditingCategory(category || null);
    form.setFieldsValue(category || { name: "", slug: "" });
    setIsModalOpen(true);
  };

  // Submit form
  const handleOk = async () => {
    try {
      setSubmitLoading(true);
      const values = await form.validateFields();
      
      if (editingCategory) {
        await axiosInstance.patch(`/categories/${editingCategory.id}`, values);
        notifyAction("danh mục", "Cập nhật", true);
      } else {
        await axiosInstance.post("/categories", values);
        notifyAction("danh mục", "Thêm", true);
      }
      
      setIsModalOpen(false);
      form.resetFields();
      refetch();
    } catch (err) {
      console.error(err);
      notifyAction("danh mục", editingCategory ? "Cập nhật" : "Thêm", false);
    } finally {
      setSubmitLoading(false);
    }
  };

  // Delete category
  const handleDelete = (id: number, categoryName: string) => {
    modal.confirm({
      title: "Xác nhận xóa danh mục",
      content: (
        <div>
          <p>Bạn có chắc muốn xóa danh mục <strong>"{categoryName}"</strong>?</p>
          <p className="text-sm text-gray-500 mt-2">
            ⚠️ Lưu ý: Không thể xóa nếu danh mục còn sản phẩm
          </p>
        </div>
      ),
      icon: <DeleteOutlined className="text-red-500" />,
      okText: "Xóa",
      okType: "danger",
      cancelText: "Hủy",
      onOk: async () => {
        try {
          await axiosInstance.delete(`/categories/${id}`);
          notifyAction("danh mục", "Xóa", true);
          refetch();
        } catch (err: any) {
          console.error("Delete error:", err.response?.data || err.message);

          const errorMsg =
            err.response?.data?.message ||
            "Không thể xóa danh mục, có lỗi xảy ra.";

          if (errorMsg.includes("sản phẩm")) {
            Modal.warning({
              title: "Không thể xóa danh mục",
              content: errorMsg,
              okText: "Đã hiểu",
              icon: <CloseCircleOutlined className="text-orange-500" />,
            });
          } else {
            notifyAction("danh mục", "Xóa", false, { description: errorMsg });
          }
        }
      },
    });
  };

  // Auto generate slug
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    if (!editingCategory) {
      const slug = name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[đĐ]/g, "d")
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
      form.setFieldValue("slug", slug);
    }
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
      render: (id: number) => (
        <Tag color="blue">#{id}</Tag>
      ),
    },
    {
      title: "Tên danh mục",
      dataIndex: "name",
      key: "name",
      render: (name: string, record: Category) => (
        <div className="flex items-center gap-2">
          <AppstoreOutlined className="text-blue-500" />
          <span className="font-medium">{name}</span>
          {!record.isActive && (
            <Tag color="default" icon={<CloseCircleOutlined />}>
              Ẩn
            </Tag>
          )}
        </div>
      ),
    },
    {
      title: "Đường dẫn (Slug)",
      dataIndex: "slug",
      key: "slug",
      render: (slug: string) => (
        <code className="px-2 py-1 bg-gray-100 rounded text-sm text-gray-700">
          /{slug}
        </code>
      ),
    },
    {
      title: "Số sản phẩm",
      key: "productCount",
      align: 'center' as const,
      render: (_: any, record: Category) => {
        const count = record.products?.length || 0;
        return (
          <Badge 
            count={count} 
            showZero 
            color={count > 0 ? "green" : "default"}
            style={{ fontSize: '12px' }}
          />
        );
      },
    },
    {
      title: "Trạng thái",
      dataIndex: "isActive",
      key: "isActive",
      align: 'center' as const,
      render: (_: any, record: Category) => (
        <Switch
          checked={record.isActive}
          onChange={() => handleToggleActive(record)}
          checkedChildren={<CheckCircleOutlined />}
          unCheckedChildren={<CloseCircleOutlined />}
        />
      ),
    },
    {
      title: "Hành động",
      key: "action",
      fixed: 'right' as const,
      width: 150,
      render: (_: any, record: Category) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => openModal(record)}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xác nhận xóa"
            description={`Xóa danh mục "${record.name}"?`}
            onConfirm={() => handleDelete(record.id, record.name)}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
            >
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <CommonLayout role={role}>
      {contextHolder}
      <div className=" space-y-6">
        {/* Statistics Cards */}
        <Row gutter={16}>
          <Col xs={24} sm={12} lg={6}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <Statistic
                title="Tổng danh mục"
                value={stats.totalCategories}
                prefix={<AppstoreOutlined className="text-blue-500" />}
                valueStyle={{ color: '#3f8600' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <Statistic
                title="Đang hoạt động"
                value={stats.activeCategories}
                prefix={<CheckCircleOutlined className="text-green-500" />}
                valueStyle={{ color: '#10b981' }}
              />
            </Card>
          </Col>
          
          <Col xs={24} sm={12} lg={6}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <Statistic
                title="Tổng sản phẩm"
                value={stats.totalProducts}
                prefix={<InboxOutlined className="text-purple-500" />}
                valueStyle={{ color: '#8b5cf6' }}
              />
            </Card>
          </Col>
        </Row>

        {/* Main Content */}
        <Card className="shadow-lg">
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 mb-1">
                  Quản lý danh mục
                </h1>
                <p className="text-gray-500 text-sm">
                  Quản lý danh mục sản phẩm trong cửa hàng
                </p>
              </div>
              <Button
                type="primary"
                size="large"
                icon={<PlusOutlined />}
                onClick={() => openModal()}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
              >
                Thêm danh mục
              </Button>
            </div>

            <Divider className="my-4" />

            {/* Search */}
            {/* <Input
              placeholder="Tìm kiếm theo tên hoặc slug..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
              size="large"
              style={{ width: 320 }}
              className="rounded-lg"
            /> */}

            {/* Table */}
            <div className="mt-4">
              <Table
                rowKey="id"
                dataSource={filteredCategories}
                columns={columns}
                loading={isLoading}
                pagination={{
                  pageSize: 10,
                  // showSizeChanger: true,
                  showTotal: (total) => `Tổng ${total} danh mục`,
                  // pageSizeOptions: ['10', '20', '50'],
                }}
                // scroll={{ x: 1000 }}
                locale={{
                  emptyText: searchText 
                    ? 'Không tìm thấy danh mục phù hợp'
                    : 'Chưa có danh mục nào'
                }}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
        }}
        footer={null}
        width={600}
        // destroyOnClose
        title={
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${editingCategory ? 'bg-gradient-to-br from-orange-500 to-red-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600'} rounded-lg flex items-center justify-center`}>
              {editingCategory ? (
                <EditOutlined className="text-white text-lg" />
              ) : (
                <PlusOutlined className="text-white text-lg" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 m-0">
                {editingCategory ? "Chỉnh sửa danh mục" : "Thêm danh mục mới"}
              </h2>
              <p className="text-sm text-gray-500 m-0">
                {editingCategory 
                  ? `ID: #${editingCategory.id} • Cập nhật thông tin danh mục`
                  : 'Tạo danh mục mới cho sản phẩm'
                }
              </p>
            </div>
          </div>
        }
      >
        <Divider className="my-4" />

        <Form form={form} layout="vertical" onFinish={handleOk}>
          <Form.Item
            name="name"
            label={<span className="font-medium text-gray-700">Tên danh mục</span>}
            rules={[
              { required: true, message: "Vui lòng nhập tên danh mục" },
              { min: 2, message: "Tên danh mục phải có ít nhất 2 ký tự" }
            ]}
          >
            <Input 
              placeholder="Ví dụ: Cà phê" 
              size="large"
              prefix={<AppstoreOutlined className="text-blue-500" />}
              onChange={handleNameChange}
              showCount
              maxLength={100}
              className="rounded-lg"
            />
          </Form.Item>

          <Form.Item
            name="slug"
            label={<span className="font-medium text-gray-700">Đường dẫn (Slug)</span>}
            rules={[
              { required: true, message: "Vui lòng nhập đường dẫn" },
              { 
                pattern: /^[a-z0-9-]+$/, 
                message: "Slug chỉ chứa chữ thường, số và dấu gạch ngang" 
              }
            ]}
            tooltip="Slug được tự động tạo từ tên, bạn có thể chỉnh sửa"
          >
            <Input 
              placeholder="vi-du: ca-phe" 
              size="large"
              prefix={<code className="text-gray-400">/</code>}
              className="rounded-lg"
              disabled={!!editingCategory}
            />
          </Form.Item>

          {!editingCategory && (
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200 mb-4">
              <p className="text-sm text-blue-700 m-0">
                💡 <strong>Mẹo:</strong> Slug sẽ được tự động tạo từ tên danh mục. 
                Bạn có thể chỉnh sửa nếu cần.
              </p>
            </div>
          )}

          <Divider className="my-4" />

          <div className="flex justify-end gap-2">
            <Button 
              size="large"
              onClick={() => {
                setIsModalOpen(false);
                form.resetFields();
              }}
              className="px-6 rounded-lg"
            >
              Hủy bỏ
            </Button>
            <Button
              type="primary"
              size="large"
              htmlType="submit"
              loading={submitLoading}
              icon={<SaveOutlined />}
              className={`px-6 rounded-lg ${
                editingCategory 
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700'
              } border-none`}
            >
              {editingCategory ? "Cập nhật" : "Thêm mới"}
            </Button>
          </div>
        </Form>
      </Modal>
    </CommonLayout>
  );
}