"use client";

import { useState, useEffect, useMemo } from "react";
import axiosAdmin from "@/app/libs/axiosAdmin";
import {
  Table,
  Form,
  Input,
  Button,
  Select,
  Popconfirm,
  Space,
  Card,
  Typography,
  Tag,
  Modal,
  Tabs,
} from "antd";
import { notifyAction } from "@/app/libs/notify";

const { Title } = Typography;

interface Employee {
  id: number;
  username: string;
  fullname?: string;
  email: string;
  role: string;
  isActive: boolean;
}

function NhanVien() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("all");

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const res = await axiosAdmin.get("/users/employees");
      setEmployees(res.data);
    } catch (error) {
      console.error(error);
      notifyAction("danh sách nhân viên", "tải", false);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const openModal = (employee?: Employee) => {
    if (employee) {
      form.setFieldsValue({
        username: employee.username,
        fullname: employee.fullname,
        email: employee.email,
        role: employee.role,
        password: "",
      });
      setEditingId(employee.id);
    } else {
      form.resetFields();
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    form.resetFields();
    setEditingId(null);
  };

  const handleAddOrUpdate = async (values: any) => {
    try {
      const payload: any = {
        username: values.username,
        email: values.email,
        role: values.role || "staff",
        fullname: values.fullname || "",
      };
      if (!editingId || values.password) payload.password = values.password;

      if (editingId) {
        const res = await axiosAdmin.patch(
          `/users/employees/${editingId}`,
          payload
        );
        setEmployees((prev) =>
          prev.map((e) => (e.id === editingId ? res.data : e))
        );
        notifyAction("nhân viên", "Cập nhật", true);
      } else {
        if (!payload.password) {
          notifyAction("nhân viên", "Thêm", false, {
            description: "Password là bắt buộc",
          });
          return;
        }
        const res = await axiosAdmin.post("/users/employees", payload);
        setEmployees((prev) => [...prev, res.data]);
        notifyAction("nhân viên", "Thêm", true);
      }

      handleCancel();
    } catch (error: any) {
      console.error(error);
      const msg = error.response?.data?.message || "Thao tác thất bại";
      notifyAction("nhân viên", editingId ? "Cập nhật" : "Thêm", false, {
        description: msg,
      });
    }
  };

  const handleDeactivate = async (employee: Employee) => {
    try {
      const res = await axiosAdmin.patch(`/users/employees/${employee.id}`, {
        isActive: !employee.isActive,
      });
      setEmployees((prev) =>
        prev.map((e) =>
          e.id === employee.id ? { ...e, isActive: res.data.isActive } : e
        )
      );
      notifyAction("nhân viên", employee.isActive ? "Khóa" : "Mở", true);
    } catch (error) {
      console.error(error);
      notifyAction("nhân viên", employee.isActive ? "Khóa" : "Mở", false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axiosAdmin.delete(`/users/employees/${id}`);
      setEmployees((prev) => prev.filter((e) => e.id !== id));
      notifyAction("nhân viên", "Xóa", true);
    } catch (error) {
      console.error(error);
      notifyAction("nhân viên", "Xóa", false);
    }
  };

  const filteredEmployees = useMemo(() => {
    switch (activeTab) {
      case "active":
        return employees.filter((e) => e.isActive);
      case "inactive":
        return employees.filter((e) => !e.isActive);
      default:
        return employees;
    }
  }, [employees, activeTab]);

  const columns = [
    { title: "Username", dataIndex: "username", key: "username" },
    { title: "Fullname", dataIndex: "fullname", key: "fullname" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role: string) => (
        <Tag color={role === "admin" ? "red" : "blue"}>{role.toUpperCase()}</Tag>
      ),
      filters: [
        { text: "Admin", value: "admin" },
        { text: "Staff", value: "staff" },
      ],
      onFilter: (value: any, record: Employee) => record.role === value,
    },
    {
      title: "Trạng thái",
      dataIndex: "isActive",
      key: "isActive",
      render: (active: boolean) => (
        <Tag color={active ? "green" : "volcano"}>
          {active ? "Cho phép vào hệ thống" : "Không được vào hệ thống"}
        </Tag>
      ),
      filters: [
        { text: "Active", value: true },
        { text: "Inactive", value: false },
      ],
      onFilter: (value: any, record: Employee) => record.isActive === value,
    },
    {
      title: "Hành động",
      key: "action",
      render: (_: any, record: Employee) => (
        <Space onClick={(e) => e.stopPropagation()}>
          <Popconfirm
            title={`Bạn có chắc muốn ${record.isActive ? "khóa" : "mở"} nhân viên này?`}
            onConfirm={() => handleDeactivate(record)}
          >
            <Button type="link">{record.isActive ? "Khóa" : "Mở"}</Button>
          </Popconfirm>
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa nhân viên này vĩnh viễn?"
            okText="Xóa"
            cancelText="Hủy"
            onConfirm={(e) => {
              e?.stopPropagation?.();
              handleDelete(record.id);
            }}
          >
            <Button type="link" danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="p-2">
      <div className="flex justify-between">
        <Title level={3}>Quản lý nhân viên</Title>
        <Button type="primary" onClick={() => openModal()} className="mb-4">
          Thêm nhân viên
        </Button>
      </div>

      {/* <Card className="shadow-lg mb-4">
        <Tabs
          activeKey={activeTab}
          onChange={(key) => setActiveTab(key)}
          items={[
            { key: "all", label: "Tất cả" },
            { key: "active", label: "Đang hoạt động" },
            { key: "inactive", label: "Đã khóa" },
          ]}
        />
      </Card> */}

      <Card className="shadow-lg">
        <Table
          columns={columns}
          dataSource={filteredEmployees}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          bordered
          onRow={(record) => ({
            onClick: () => openModal(record),
            style: { cursor: "pointer" },
          })}
        />
      </Card>

      <Modal
        title={editingId ? "Chỉnh sửa nhân viên" : "Thêm nhân viên"}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        className="text-center"
      >
        <Form form={form} layout="vertical" onFinish={handleAddOrUpdate}>
          <div className="grid grid-cols-2 gap-x-5 shadow p-4 mb-4">
            <Form.Item
              name="username"
              label="Tài khoản"
              rules={[{ required: true, message: "Username là bắt buộc" }]}
            >
              <Input placeholder="Nhập tài khoản đăng nhập..." />
            </Form.Item>

            <Form.Item
              name="fullname"
              label="Họ và tên"
              rules={[{ required: true, message: "Họ tên là bắt buộc" }]}
            >
              <Input placeholder="Nhập họ tên..." />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[{ required: true, message: "Email là bắt buộc" }]}
            >
              <Input placeholder="Nhập email..." />
            </Form.Item>

            {!editingId && (
              <Form.Item
                name="password"
                label="Mật khẩu"
                rules={[{ required: true, message: "Password là bắt buộc" }]}
              >
                <Input.Password placeholder="Nhập mật khẩu..." />
              </Form.Item>
            )}

            <Form.Item name="role" label="Vai trò" initialValue="staff">
              <Select>
                <Select.Option value="staff">Nhân viên</Select.Option>
                <Select.Option value="admin">Admin</Select.Option>
              </Select>
            </Form.Item>
          </div>
          <div className="flex justify-end gap-2">
            <Button onClick={handleCancel}>Hủy</Button>
            <Button type="primary" htmlType="submit">
              {editingId ? "Cập nhật" : "Thêm"}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}

export default NhanVien;
