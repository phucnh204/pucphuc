"use client";

import React, { useEffect, useState } from "react";
import { Modal, Form, Input, Upload, Button } from "antd";
import { RcFile, UploadFile } from "antd/es/upload";
import axios from "axios";
import axiosAdmin from "@/app/libs/axiosAdmin";


export interface BannerFormValues {
  title: string;
  image: string;
}

interface BannerModalProps {
  open: boolean;
  banner?: { id: number; title: string; image: string } | null;
  onClose: () => void;
  onFinish: (values: BannerFormValues) => void;
}

export default function BannerModal({
  open,
  banner,
  onClose,
  onFinish,
}: BannerModalProps) {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  useEffect(() => {
    if (banner) {
      form.setFieldsValue({ title: banner.title });
      setUploadedImage(banner.image);
      setFileList([
        {
          uid: "-1",
          name: banner.image.split("/").pop() || "image",
          status: "done",
          url: banner.image,
          thumbUrl: banner.image,
        },
      ]);
    } else {
      form.resetFields();
      setFileList([]);
      setUploadedImage(null);
    }
  }, [banner, form]);

  const handleFinish = (values: any) => {
    if (!uploadedImage) {
      Modal.error({
        title: "Thiếu hình ảnh",
        content: "Vui lòng upload hình ảnh",
      });
      return;
    }
    onFinish({ ...values, image: uploadedImage });
  };

  return (
    <Modal
      open={open}
      title={banner ? "Sửa Banner" : "Thêm Banner"}
      onCancel={onClose}
      footer={null}
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item
          label="Tiêu đề"
          name="title"
          rules={[{ required: true, message: "Vui lòng nhập tiêu đề" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item label="Hình ảnh" required>
          <Upload.Dragger
            name="file"
            listType="picture-card"
            maxCount={1}
            fileList={fileList}
            beforeUpload={(file) => {
              const isImage = file.type.startsWith("image/");
              if (!isImage) {
                Modal.error({
                  title: "Lỗi",
                  content: "Chỉ được upload file ảnh!",
                });
                return Upload.LIST_IGNORE; // tránh AntD tự thêm file
              }
              return true;
            }}
            onChange={({ fileList }) => setFileList(fileList)}
            customRequest={async ({ file, onSuccess, onError }) => {
              setUploading(true);
              const formData = new FormData();
              formData.append("files", file as RcFile);

              try {
                const res = await axiosAdmin.post("/upload/products", formData, {
                  headers: { "Content-Type": "multipart/form-data" },
                });

                 const imageUrl = res.data.imageUrls[0];
                setUploadedImage(imageUrl);

                setFileList([
                  {
                    uid: "-1",
                    name: (file as RcFile).name,
                    status: "done",
                    url: imageUrl,
                    thumbUrl: imageUrl,
                  },
                ]);

                onSuccess?.(res.data, new XMLHttpRequest());
              } catch (err) {
                console.error(err);
                onError?.(err as Error);
              } finally {
                setUploading(false);
              }
            }}
            disabled={uploading}
          >
            {fileList.length === 0 && (
              <p className="text-center">
                Nhấn hoặc kéo thả để upload hình ảnh
              </p>
            )}
          </Upload.Dragger>
        </Form.Item>

        <Form.Item>
          <div className="flex justify-end gap-2">
            <Button onClick={onClose}>Hủy</Button>
            <Button type="primary" htmlType="submit" loading={uploading}>
              {banner ? "Cập nhật" : "Thêm mới"}
            </Button>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
}
