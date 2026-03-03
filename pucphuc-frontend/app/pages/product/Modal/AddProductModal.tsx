"use client";

import { useEffect, useState } from "react";
import {
  Modal,
  Button,
  Input,
  Form,
  Select,
  Upload,
  Card,
  Divider,
  Space,
  message,
} from "antd";
import { PlusOutlined, InboxOutlined, CloseOutlined } from "@ant-design/icons";
import axiosAdmin from "@/app/libs/axiosConfig";
import { notify, notifyAction } from "@/app/libs/notify";
import { ClipboardPenLine, FileImage } from "lucide-react";

const { Option } = Select;

interface AddProductModalProps {
  isModalOpen: boolean;
  handleClose: () => void;
  refetch: () => void;
  categories: { id: number; name: string }[];
  brands: { id: number; name: string }[];
}

export default function AddProductModal({
  isModalOpen,
  handleClose,
  refetch,
  categories,
}: AddProductModalProps) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);
  const [priceDisplay, setPriceDisplay] = useState("");
  const [attributeOptions, setAttributeOptions] = useState<
    { attribute_name: string; values: string[] }[]
  >([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>([]);

  const user = JSON.parse(sessionStorage.getItem("user") || "{}");

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const res = await axiosAdmin.get("/brands");
        if (res.data.status === "success") setBrands(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBrands();

    const fetchAttributes = async () => {
      try {
        const res = await axiosAdmin.get("/admin/products/attributes");
        if (res.data.status === "success") setAttributeOptions(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAttributes();
  }, []);

  useEffect(() => {
    if (!isModalOpen) {
      form.resetFields();
      setImageFile(null);
      setPreviewImage(null);
    }
  }, [isModalOpen, form]);

  const handleBeforeUpload = (file: File) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      notify("error", "Vui lòng chỉ upload file hình ảnh!");
      return false;
    }
    const isLt5M = file.size / 1024 / 1024 < 50;
    if (!isLt5M) {
      notify("error", "Hình ảnh phải nhỏ hơn 50MB!");
      return false;
    }

    setImageFiles((prev) => [...prev, file]);

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImages((prev) => [...prev, e.target?.result as string]);
    };
    reader.readAsDataURL(file);

    return false;
  };

  const handleSubmit = async (values: any) => {
    if (!values.category_id) {
      notify("error", "Vui lòng chọn danh mục sản phẩm!");
      return;
    }

    if (imageFiles.length === 0) {
      notify("error", "Vui lòng chọn ít nhất 1 hình ảnh!");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      imageFiles.forEach((file) => {
        formData.append("files", file); // key phải là 'files' giống NestJS
      });

      // Upload tất cả file 1 request
      const uploadRes = await axiosAdmin.post("/upload/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (uploadRes.data.status !== "success") {
        throw new Error(uploadRes.data.message || "Upload ảnh thất bại!");
      }

      const uploadedImageUrls = uploadRes.data.imageUrls; // lấy mảng đúng

      const payload = {
        ...values,
        price: Number(values.price),
        quantity: Number(values.quantity),
        category_id: Number(values.category_id),
        brand_id: values.brand_id ? Number(values.brand_id) : undefined,
        images: uploadedImageUrls, // gửi mảng ảnh
        user_id: user.id,
      };

      const postRes = await axiosAdmin.post("/admin/products", payload);

      if (postRes.data.status === "success") {
        notifyAction("sản phẩm", "Thêm", true);
        form.resetFields();
        setImageFiles([]);
        setPreviewImages([]);
        refetch();
        handleClose();
      } else {
        throw new Error(postRes.data.message || "Thêm sản phẩm thất bại");
      }
    } catch (err: any) {
      console.error(err);
      notifyAction("sản phẩm", "Thêm", false, { description: err?.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={isModalOpen}
      onCancel={handleClose}
      footer={null}
      centered
      width={1100}
      destroyOnClose
      className="product-modal"
      // title={
      //   <div className="flex items-center justify-between pr-8">
      //     <div className="flex items-center gap-3">
      //       <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
      //         <PlusOutlined className="text-white text-lg" />
      //       </div>
      //       <div>
      //         <h2 className="text-xl font-bold text-gray-800 m-0">Thêm sản phẩm mới</h2>
      //         <p className="text-sm text-gray-500 m-0">Điền thông tin chi tiết sản phẩm</p>
      //       </div>
      //     </div>
      //   </div>
      // }
    >
      {/* <Divider className="my-4" /> */}

      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT COLUMN - Basic Info */}
          <div className="space-y-4">
            <Card
              className="shadow-md border-l-4 border-l-blue-500 "
              styles={{ body: { padding: "45px" } }}
            >
              <div className="flex items-center gap-2 mb-4">
                <ClipboardPenLine />
                <h3 className="text-lg font-semibold m-0">Thông tin cơ bản</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  label={
                    <span className="font-medium text-gray-700">
                      Tên sản phẩm
                    </span>
                  }
                  name="name"
                  rules={[
                    { required: true, message: "Vui lòng nhập tên sản phẩm" },
                    { min: 3, message: "Tên sản phẩm phải có ít nhất 3 ký tự" },
                    { max: 200, message: "Tên sản phẩm không quá 200 ký tự" },
                  ]}
                >
                  <Input
                    placeholder="Ví dụ: Công nghệ cao cấp"
                    size="large"
                    showCount
                    maxLength={200}
                    className="rounded-lg"
                  />
                </Form.Item>
                <Form.Item
                  label={
                    <span className="font-medium text-gray-700">Danh mục</span>
                  }
                  name="category_id"
                  rules={[
                    { required: true, message: "Vui lòng chọn danh mục" },
                  ]}
                >
                  <Select
                    placeholder="Chọn danh mục sản phẩm"
                    size="large"
                    className="rounded-lg"
                    showSearch
                    optionFilterProp="children"
                  >
                    {categories.map((c) => (
                      <Option key={c.id} value={c.id}>
                        <span className="flex items-center gap-2">
                          📁 {c.name}
                        </span>
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Form.Item label="IMEI" name="imei">
                  <Input placeholder="Nhập IMEI" className="rounded-lg" />
                </Form.Item>

                {/* Serial Number */}
                <Form.Item label="Serial Number" name="serial_number">
                  <Input
                    placeholder="Nhập Serial Number"
                    className="rounded-lg"
                  />
                </Form.Item>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  label="Giá bán"
                  name="price"
                  rules={[
                    { required: true, message: "Vui lòng nhập giá" },
                    {
                      validator: (_, value) =>
                        value > 0
                          ? Promise.resolve()
                          : Promise.reject("Giá phải lớn hơn 0"),
                    },
                  ]}
                >
                  <Input
                    size="large"
                    placeholder="50.000"
                    value={priceDisplay}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/[^\d]/g, ""); // chỉ giữ số
                      if (!raw) {
                        setPriceDisplay("");
                        form.setFieldsValue({ price: null });
                        return;
                      }
                      // Format theo kiểu VN (dấu chấm phân cách hàng nghìn)
                      const formatted = parseInt(raw, 10).toLocaleString(
                        "vi-VN"
                      );
                      setPriceDisplay(formatted);
                      form.setFieldsValue({ price: parseInt(raw, 10) });
                    }}
                    suffix="₫"
                  />
                </Form.Item>

                <Form.Item
                  label={
                    <span className="font-medium text-gray-700">Số lượng</span>
                  }
                  name="quantity"
                  rules={[
                    { required: true, message: "Vui lòng nhập số lượng" },
                    {
                      validator: (_, value) =>
                        value >= 1
                          ? Promise.resolve()
                          : Promise.reject("Số lượng tối thiểu là 1"),
                    },
                  ]}
                >
                  <Input
                    type="number"
                    placeholder="100"
                    min={1}
                    size="large"
                    className="rounded-lg"
                  />
                </Form.Item>
              </div>

              {/* <Form.Item
                label={
                  <span className="font-medium text-gray-700">Thương hiệu</span>
                }
                name="brand_id"
                tooltip="Chọn có sẵn hoặc nhập tên mới để tạo"
              >
                <Select
                  placeholder="Chọn hoặc nhập thương hiệu mới"
                  mode="tags"
                  tokenSeparators={[","]}
                  size="large"
                  className="rounded-lg"
                  maxTagCount={1}
                  onChange={async (value) => {
                    const lastValue = value[value.length - 1];
                    if (
                      typeof lastValue === "string" &&
                      !brands.find((b) => b.name === lastValue)
                    ) {
                      try {
                        const res = await axiosAdmin.post("/brands", {
                          name: lastValue,
                        });
                        if (res.data.status === "success") {
                          setBrands((prev) => [...prev, res.data.data]);
                          notify(
                            "success",
                            `Đã tạo thương hiệu "${lastValue}"`
                          );
                        }
                      } catch {
                        message.error("Không thể tạo thương hiệu mới");
                      }
                    }
                  }}
                >
                  {brands.map((b) => (
                    <Option key={b.id} value={b.id.toString()}>
                      🏷️ {b.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item> */}

              <Form.Item
                label={
                  <span className="font-medium text-gray-700">
                    Mô tả sản phẩm
                  </span>
                }
                name="description"
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Nhập mô tả chi tiết về sản phẩm..."
                  showCount
                  maxLength={500}
                  className="rounded-lg"
                />
              </Form.Item>
            </Card>
          </div>

          {/* RIGHT COLUMN - Image & Attributes */}
          <div className="">
            <div
              className=" "
              // styles={{ body: { padding: "20px" } }}
            >
              <div className="flex items-center gap-2 ">
                <FileImage />
                <h3 className="text-lg font-semibold m-0">Hình ảnh sản phẩm</h3>
              </div>

              <Form.Item>
                <Upload.Dragger
                  beforeUpload={handleBeforeUpload}
                  maxCount={10}
                  multiple
                  accept="image/*"
                  showUploadList={false}
                  className="rounded-xl  hover:border-blue-500 transition-colors p-2"
                >
                  {previewImages.length > 0 ? (
                    <div className="flex gap-2 flex-wrap justify-center">
                      {previewImages.map((img, index) => (
                        <div key={index} className="relative group w-32 h-32">
                          <img
                            src={img}
                            alt={`preview-${index}`}
                            className="w-full h-full object-cover rounded-lg"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-lg transition-opacity">
                            <Button
                              size="small"
                              icon={<CloseOutlined />}
                              onClick={(e) => {
                                e.stopPropagation();
                                setImageFiles((prev) =>
                                  prev.filter((_, i) => i !== index)
                                );
                                setPreviewImages((prev) =>
                                  prev.filter((_, i) => i !== index)
                                );
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-40">
                      <p className="text-4xl text-blue-500 mb-2">
                        <InboxOutlined />
                      </p>
                      <p className="text-base font-medium text-gray-700 text-center">
                        Kéo thả hoặc nhấn để tải ảnh lên
                      </p>
                      <p className="text-xs text-gray-500 mt-1 text-center">
                        Hỗ trợ: JPG, PNG, GIF (tối đa 5MB mỗi ảnh)
                      </p>
                    </div>
                  )}
                </Upload.Dragger>
              </Form.Item>
            </div>

            <Card
              className="shadow-md border-l-4 border-l-orange-500"
              styles={{ body: { padding: "20px" } }}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">⚙️</span>
                <h3 className="text-lg font-semibold m-0">
                  Thuộc tính sản phẩm
                </h3>
              </div>

              <Form.List name="details">
                {(fields, { add, remove }) => (
                  <>
                    <div className="space-y-3 max-h-[175px] overflow-y-auto pr-2">
                      {fields.map((field) => {
                        const { key, ...restField } = field;
                        const selectedAttrName = form.getFieldValue([
                          "details",
                          field.name,
                          "attribute_name",
                        ]);
                        const valuesForSelectedAttr =
                          attributeOptions.find(
                            (a) => a.attribute_name === selectedAttrName
                          )?.values || [];

                        return (
                          <div
                            key={`details-${key}-${field.name}`}
                            className="grid grid-cols-[1fr_auto] gap-3 p-3 shadow-sm   hover:bg-blue-50 transition-all bg-white"
                          >
                            <div className="grid grid-cols-2 gap-3">
                              <Form.Item
                                key={`attr-name-${key}`}
                                {...restField}
                                name={[field.name, "attribute_name"]}
                                fieldKey={[
                                  field.key,
                                  field.name,
                                  "attribute_name",
                                ]}
                                rules={[
                                  {
                                    required: true,
                                    message: "Chọn thuộc tính",
                                  },
                                ]}
                                className="mb-0"
                              >
                                <Select
                                  placeholder="Thuộc tính"
                                  mode="tags"
                                  size="middle"
                                  className="rounded-lg"
                                  popupClassName="shadow-lg"
                                >
                                  {attributeOptions.map((attr) => (
                                    <Option
                                      key={attr.attribute_name}
                                      value={attr.attribute_name}
                                    >
                                      {attr.attribute_name}
                                    </Option>
                                  ))}
                                </Select>
                              </Form.Item>

                              <Form.Item
                                key={`attr-value-${key}`}
                                {...restField}
                                name={[field.name, "attribute_value"]}
                                fieldKey={[
                                  field.key,
                                  field.name,
                                  "attribute_value",
                                ]}
                                rules={[
                                  { required: true, message: "Chọn giá trị" },
                                ]}
                                className="mb-0"
                              >
                                <Select
                                  placeholder="Giá trị"
                                  mode="tags"
                                  size="middle"
                                  className="rounded-lg"
                                  popupClassName="shadow-lg"
                                >
                                  {valuesForSelectedAttr.map((v) => (
                                    <Option key={`attr-${key}-${v}`} value={v}>
                                      {v}
                                    </Option>
                                  ))}
                                </Select>
                              </Form.Item>
                            </div>

                            <Button
                              type="text"
                              danger
                              icon={<CloseOutlined />}
                              onClick={() => remove(field.name)}
                              className="self-center hover:bg-red-100 p-1 rounded-full transition-colors"
                              size="small"
                            />
                          </div>
                        );
                      })}
                    </div>

                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                      className="mt-3 rounded-lg border-2 hover:border-blue-500 hover:text-blue-500"
                      size="large"
                    >
                      Thêm thuộc tính mới
                    </Button>
                  </>
                )}
              </Form.List>
            </Card>
          </div>
        </div>

        <Divider className="my-4" />

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3">
          <Button
            size="large"
            onClick={handleClose}
            className="px-6 rounded-lg"
          >
            Hủy bỏ
          </Button>
          <Button
            type="primary"
            size="large"
            htmlType="submit"
            loading={loading}
            icon={<PlusOutlined />}
            className="px-6 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 border-none"
          >
            Thêm sản phẩm
          </Button>
        </div>
      </Form>
    </Modal>
  );
}
