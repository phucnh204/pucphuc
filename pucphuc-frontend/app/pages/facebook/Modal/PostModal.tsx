import { FC, useEffect, useState } from "react";
import { Modal, Form, Input, Button, Upload, Space, Divider } from "antd";
import { RcFile, UploadFile } from "antd/es/upload";
import { PlusOutlined, InboxOutlined } from "@ant-design/icons";
import axiosAdmin from "@/app/libs/axiosAdmin";

import { notify } from "@/app/libs/notify"; // import notify

export interface Post {
  id: number;
  title: string;
  url: string;
  content?: string;
  image: string;
  date?: string;
}

interface PostModalProps {
  open: boolean;
  post?: Post | null;
  onClose: () => void;
  onFinish: (values: {
    title: string;
    url: string;
    content?: string;
    image: string;
  }) => void;
}

const PostModal: FC<PostModalProps> = ({ open, post, onClose, onFinish }) => {
  const [form] = Form.useForm();
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (post?.image) {
      const imageUrl = post.image;
      setUploadedImage(imageUrl);
      setFileList([
        {
          uid: "-1",
          name: imageUrl.split("/").pop() || "image",
          status: "done",
          url: imageUrl,
          thumbUrl: imageUrl,
        },
      ]);
    } else {
      setFileList([]);
      setUploadedImage(null);
    }

    form.setFieldsValue({
      title: post?.title || "",
      content: post?.content || "",
      url: post?.url || "",
    });
  }, [post, form]);

  const formatDateForMySQL = (date: Date) => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
      date.getSeconds()
    )}`;
  };

  const handleFinish = (values: any) => {
    if (!uploadedImage) {
      notify("error", "Vui lòng upload hình ảnh cho bài viết");
      return;
    }
    onFinish({
      ...values,
      image: uploadedImage,
      date: formatDateForMySQL(new Date()),
    });
  };

  useEffect(() => {
    if (!open) {
      setUploadedImage(null);
      setFileList([]);
      form.resetFields();
      setUploading(false);
    }
  }, [open, form]);

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold">
            {post ? "Chỉnh sửa bài viết" : " Thêm bài viết mới"}
          </span>
        </div>
      }
      open={open}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <Divider className="my-4" />

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        requiredMark="optional"
      >
        <Form.Item label="Hình ảnh bài viết" required>
          <Upload.Dragger
            name="file"
            listType="picture-card"
            maxCount={1}
            fileList={fileList}
            beforeUpload={(file) => {
              const isImage = file.type.startsWith("image/");
              if (!isImage) {
                notify("error", "Vui lòng chỉ upload file hình ảnh!");
                return Upload.LIST_IGNORE;
              }
              const isLt5M = file.size / 1024 / 1024 < 50;
              if (!isLt5M) {
                notify("error", "Hình ảnh phải nhỏ hơn 50MB!");
                return Upload.LIST_IGNORE;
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
                  } as UploadFile,
                ]);
                onSuccess?.(res.data, new XMLHttpRequest());
                notify("success", "Upload hình ảnh thành công!");
              } catch (err) {
                console.error(err);
                notify("error", "Upload hình ảnh thất bại. Vui lòng thử lại!");
                onError?.(err as Error);
              } finally {
                setUploading(false);
              }
            }}
            disabled={uploading}
          >
            {fileList.length === 0 && (
              <div className="py-4">
                <p className="ant-upload-drag-icon">
                  <InboxOutlined style={{ fontSize: 48, color: "#1890ff" }} />
                </p>
                <p className="ant-upload-text font-medium">
                  Nhấn hoặc kéo thả để upload hình ảnh
                </p>
                <p className="ant-upload-hint text-gray-500">
                  Hỗ trợ: JPG, PNG, GIF (tối đa 50MB)
                </p>
              </div>
            )}
          </Upload.Dragger>
        </Form.Item>

        <Form.Item
          label="Tiêu đề bài viết"
          name="title"
          rules={[
            { required: true, message: "Vui lòng nhập tiêu đề" },
            { min: 5, message: "Tiêu đề phải có ít nhất 5 ký tự" },
            { max: 200, message: "Tiêu đề không được quá 200 ký tự" },
          ]}
        >
          <Input placeholder="Nhập tiêu đề..." size="large" showCount maxLength={200} />
        </Form.Item>

        <Form.Item
          label="Đường dẫn URL"
          name="url"
          rules={[{ required: true, message: "Vui lòng nhập đường dẫn" }]}
          tooltip="URL phải bắt đầu bằng dấu /, ví dụ: /posts/bai-viet-moi"
        >
          <Input placeholder="Ví dụ: /posts/bai-viet-moi-nhat" size="large" prefix={<span>🔗</span>} />
        </Form.Item>
{/*  */}
        <Divider className="my-4" />

        <Form.Item className="mb-0">
          <Space className="w-full justify-end">
            <Button size="large" onClick={onClose}>
              Hủy bỏ
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={uploading}
              icon={post ? undefined : <PlusOutlined />}
            >
              {post ? "Cập nhật" : "Thêm mới"}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PostModal;
