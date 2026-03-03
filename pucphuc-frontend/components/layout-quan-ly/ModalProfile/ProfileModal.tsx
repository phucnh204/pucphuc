"use client";

import React, { useState, useEffect } from "react";
import { Modal, Tabs, Form, Input, Button, Avatar } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import axiosAdmin from "@/app/libs/axiosAdmin";
import { notify } from "@/app/libs/notify";


interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  userId: number;
  onUpdateSuccess?: () => void;
}

interface UserProfile {
  username: string;
  email: string;
  fullname: string;
  phone?: string;
  address?: string;
  avatar?: string;
}

export default function ProfileModal({
  open,
  onClose,
  userId,
  onUpdateSuccess,
}: ProfileModalProps) {
  const [activeTab, setActiveTab] = useState("profile");
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState<UserProfile | null>(null);
  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();

  // Load user info
  useEffect(() => {
    if (open && userId) fetchUserData();
  }, [open, userId]);

  const fetchUserData = async () => {
    try {
      const response = await axiosAdmin.get(`/users/${userId}`);
      setUserData(response.data);
      profileForm.setFieldsValue(response.data);
    } catch (error: any) {
      notify("error", "Không thể tải thông tin người dùng");
    }
  };

  // === UPDATE PROFILE ===
  const handleUpdateProfile = async (values: any) => {
    setLoading(true);
    try {
      await axiosAdmin.patch(`/users/profile/${userId}`, values);

      notify("success", "Cập nhật thông tin thành công!");

      // Update session
      const storedUser = sessionStorage.getItem("user");
      if (storedUser) {
        const user = JSON.parse(storedUser);
        sessionStorage.setItem("user", JSON.stringify({ ...user, ...values }));
      }

      onUpdateSuccess?.();
      onClose();
    } catch (error: any) {
      notify("error", error.response?.data?.message || "Cập nhật thông tin thất bại");
    } finally {
      setLoading(false);
    }
  };

  // === CHANGE PASSWORD ===
  const handleChangePassword = async (values: any) => {
    setLoading(true);
    try {
      await axiosAdmin.patch(`/users/change-password/${userId}`, {
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });

      notify("success", "Đổi mật khẩu thành công!");

      passwordForm.resetFields();
      setActiveTab("profile");
    } catch (error: any) {
      notify("error", error.response?.data?.message || "Đổi mật khẩu thất bại");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    profileForm.resetFields();
    passwordForm.resetFields();
    setActiveTab("profile");
    onClose();
  };

  const tabItems = [
    {
      key: "profile",
      label: (
        <span className="flex items-center gap-2 cursor-pointer">
          <UserOutlined />
          Thông tin cá nhân
        </span>
      ),
      children: (
        <Form form={profileForm} layout="vertical" onFinish={handleUpdateProfile} className="mt-4">
          <div className="flex justify-center mb-4">
            <Avatar
              size={90}
              icon={<UserOutlined />}
              src={userData?.avatar}
              className="border shadow-sm hover:scale-105 transition-transform cursor-pointer"
            />
          </div>

          <Form.Item
            label="Tên đăng nhập"
            name="username"
            rules={[
              { required: true, message: "Vui lòng nhập tên đăng nhập" },
              { min: 3, message: "Tối thiểu 3 ký tự" },
            ]}
          >
            <Input placeholder="Nhập tên đăng nhập" />
          </Form.Item>

          <Form.Item
            label="Họ và tên"
            name="fullname"
            rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
          >
            <Input placeholder="Nhập họ và tên" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email" },
              { type: "email", message: "Email không hợp lệ" },
            ]}
          >
            <Input placeholder="Nhập email" />
          </Form.Item>

          <Form.Item className="mb-0">
            <div className="flex gap-2 justify-end">
              <Button onClick={handleCancel}>Hủy</Button>
              <Button type="primary" loading={loading} htmlType="submit">
                Cập nhật
              </Button>
            </div>
          </Form.Item>
        </Form>
      ),
    },
    {
      key: "password",
      label: (
        <span className="flex items-center gap-2 cursor-pointer">
          <LockOutlined />
          Đổi mật khẩu
        </span>
      ),
      children: (
        <Form form={passwordForm} layout="vertical" onFinish={handleChangePassword} className="mt-4">
          <Form.Item
            label="Mật khẩu hiện tại"
            name="currentPassword"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu hiện tại" }]}
          >
            <Input.Password placeholder="Nhập mật khẩu hiện tại" />
          </Form.Item>

          <Form.Item
            label="Mật khẩu mới"
            name="newPassword"
            rules={[
              { required: true, message: "Vui lòng nhập mật khẩu mới" },
              { min: 6, message: "Ít nhất 6 ký tự" },
            ]}
          >
            <Input.Password placeholder="Nhập mật khẩu mới" />
          </Form.Item>

          <Form.Item
            label="Xác nhận mật khẩu mới"
            name="confirmPassword"
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "Vui lòng xác nhận mật khẩu mới" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) return Promise.resolve();
                  return Promise.reject(new Error("Mật khẩu xác nhận không khớp!"));
                },
              }),
            ]}
          >
            <Input.Password placeholder="Nhập lại mật khẩu" />
          </Form.Item>

          <Form.Item className="mb-0">
            <div className="flex gap-2 justify-end">
              <Button onClick={handleCancel}>Hủy</Button>
              <Button type="primary" loading={loading} htmlType="submit">
                Đổi mật khẩu
              </Button>
            </div>
          </Form.Item>
        </Form>
      ),
    },
  ];

  return (
    <Modal title="Cài đặt tài khoản" open={open} onCancel={handleCancel} footer={null} width={600}>
      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />
    </Modal>
  );
}
