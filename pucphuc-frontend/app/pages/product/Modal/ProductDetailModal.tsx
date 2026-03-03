"use client";
import { useEffect, useState } from "react";
import {
  Modal,
  Button,
  Input,
  Switch,
  Form,
  Card,
  Upload,
  Select,
  Divider,
} from "antd";
import {
  PlusOutlined,
  SaveOutlined,
  CloseOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import axiosAdmin from "@/app/libs/axiosConfig";
import { notify, notifyAction } from "@/app/libs/notify";

const { Option } = Select;
const { TextArea } = Input;

export default function ProductDetailModal({
  selectedProduct,
  isModalOpen,
  handleClose,
  refetch,
}: {
  selectedProduct: any;
  isModalOpen: boolean;
  handleClose: () => void;
  refetch: () => void;
}) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [isActive, setIsActive] = useState(selectedProduct?.isActive ?? true);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [attributeOptions, setAttributeOptions] = useState<
    { attribute_name: string; values: string[] }[]
  >([]);
  const [fileList, setFileList] = useState<any[]>([]);
  const [categories, setCategories] = useState<{ id: number; name: string }[]>(
    []
  );
  const [brands, setBrands] = useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          axiosAdmin.get("/categories"),
          axiosAdmin.get("/brands"),
        ]);
        if (catRes.data) setCategories(catRes.data);
        if (brandRes.data.status === "success") setBrands(brandRes.data.data);
      } catch (err) {
        console.error(err);
        notify("error", "Không thể tải danh mục hoặc thương hiệu");
      }
    };
    fetchOptions();
  }, []);

  useEffect(() => {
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
    if (selectedProduct) {
      form.setFieldsValue({
        name: selectedProduct.name,
        price: selectedProduct.price,
        quantity: selectedProduct.quantity,
        description: selectedProduct.description,
        category_id: selectedProduct.category?.id ?? null,
        brand_id: selectedProduct.brand?.id ?? null,
        details_imei: selectedProduct.imei || "",
        details_serial: selectedProduct.serial_number || "",
        details:
          selectedProduct.details?.map((d: any) => ({
            attribute_name: d.attribute_name,
            attribute_value: Array.isArray(d.attribute_value)
              ? d.attribute_value
              : d.attribute_value.split(",").map((v: string) => v.trim()),
          })) || [],
      });

      if (selectedProduct.images && selectedProduct.images.length > 0) {
        setFileList(
          selectedProduct.images.map((img: any, idx: any) => ({
            uid: `${idx}`,
            name: `image_${idx}.jpg`,
            status: "done",
            url: `${process.env.NEXT_PUBLIC_API_URL}${img}`,
            thumbUrl: `${process.env.NEXT_PUBLIC_API_URL}${img}`,
          }))
        );
      } else if (selectedProduct.image) {
        setFileList([
          {
            uid: "-1",
            name: "current.jpg",
            status: "done",
            url: `${process.env.NEXT_PUBLIC_API_URL}${selectedProduct.image}`,
            thumbUrl: `${process.env.NEXT_PUBLIC_API_URL}${selectedProduct.image}`,
          },
        ]);
      } else {
        setFileList([]);
      }
    }
  }, [selectedProduct, form]);

  const handleUpdate = async (values: any) => {
  setLoading(true);
  try {
    const uploadedImages: string[] = [];

    for (const file of fileList) {
      if (file.originFileObj) {
        
        if (file.url) {
          uploadedImages.push(
            file.url.replace(process.env.NEXT_PUBLIC_API_URL, "")
          );
        }
      } else if (file.url) {
        // ✅ Ảnh cũ - giữ nguyên
        uploadedImages.push(
          file.url.replace(process.env.NEXT_PUBLIC_API_URL, "")
        );
      }
    }

    const details = (values.details || []).map((d: any) => ({
      attribute_name: d.attribute_name,
      attribute_value: Array.isArray(d.attribute_value)
        ? d.attribute_value.join(", ")
        : d.attribute_value,
    }));

    const updatedValues = {
      name: values.name,
      price: Number(values.price),
      quantity: Number(values.quantity),
      description: values.description || "",
      category_id: values.category_id ? Number(values.category_id) : null,
      brand_id: values.brand_id ? Number(values.brand_id) : null,
      image: uploadedImages[0] || "",
      images: uploadedImages, // ✅ Tất cả ảnh
      imei: values.details_imei || "",
      serial_number: values.details_serial || "",
      details,
    };

    const response = await axiosAdmin.patch(
      `/admin/products/${selectedProduct.id}`,
      updatedValues
    );

    if (response.data.status === "success") {
      notifyAction("sản phẩm", "Cập nhật", true);
      handleClose();
      refetch();
    }
  } catch (err: any) {
    console.error(err);
    notifyAction(
      "sản phẩm",
      "Cập nhật",
      false,
      err.response?.data?.message || "Có lỗi xảy ra"
    );
  } finally {
    setLoading(false);
  }
};

  const handleToggleActive = async (checked: boolean) => {
    try {
      setIsActive(checked);
      await axiosAdmin.patch(`/admin/products/${selectedProduct.id}/active`, {
        isActive: checked,
      });
      notify("success", `Sản phẩm đã được ${checked ? "kích hoạt" : "ẩn"}`);
      refetch();
    } catch (err) {
      console.error(err);
      notify("error", "Không thể cập nhật trạng thái");
      setIsActive(!checked);
    }
  };

  return (
    <Modal
      open={isModalOpen}
      onCancel={handleClose}
      footer={null}
      width={1200}
      centered
      title={
        <div className="flex items-center justify-between pr-8">
          {/* <div className="flex items-center gap-3">
            <span className="text-xl font-bold"> Chỉnh sửa sản phẩm</span>
            <Switch
              checked={isActive}
              onChange={handleToggleActive}
              checkedChildren="Đang bán"
              unCheckedChildren="Đã ẩn"
            />
          </div> */}
          <span className="text-sm text-gray-500">
            ID: #{selectedProduct?.id}
          </span>
        </div>
      }
    >
      {selectedProduct && (
        <Form
          form={form}
          layout="vertical"
          onFinish={handleUpdate}
          className="max-h-[85vh] overflow-y-auto px-2"
        >
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <Card title=" Thông tin sản phẩm" size="small">
                <div className="grid grid-cols-2 gap-3">
                  <Form.Item
                    label="Tên sản phẩm"
                    name="name"
                    rules={[
                      { required: true, message: "Vui lòng nhập tên sản phẩm" },
                      {
                        min: 3,
                        message: "Tên sản phẩm phải có ít nhất 3 ký tự",
                      },
                    ]}
                  >
                    <Input placeholder="Nhập tên sản phẩm" />
                  </Form.Item>
                   <Form.Item
                  label="Danh mục"
                  name="category_id"
                  rules={[
                    { required: true, message: "Vui lòng chọn danh mục" },
                  ]}
                >
                  <Select placeholder="Chọn danh mục" allowClear>
                    {categories.map((c) => (
                      <Option key={c.id} value={c.id}>
                        📁 {c.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
                </div>
                <div className="grid grid-cols-2 gap-3">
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
                    <Input type="number" />
                  </Form.Item>

                  <Form.Item
                    label="Số lượng"
                    name="quantity"
                    rules={[
                      { required: true, message: "Vui lòng nhập số lượng" },
                      {
                        validator: (_, value) =>
                          value >= 0
                            ? Promise.resolve()
                            : Promise.reject("Số lượng không được âm"),
                      },
                    ]}
                  >
                    <Input type="number" />
                  </Form.Item>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Form.Item label="IMEI" name="details_imei">
                    <Input placeholder="Nhập IMEI" />
                  </Form.Item>

                  <Form.Item label="Serial Number" name="details_serial">
                    <Input placeholder="Nhập Serial Number" />
                  </Form.Item>
                </div>
               

                <Form.Item label="Mô tả sản phẩm" name="description">
                  <TextArea rows={3} placeholder="Nhập mô tả..." />
                </Form.Item>
              </Card>
            </div>

            <div className="space-y-4">
              <Card title=" Hình ảnh sản phẩm" size="small">
                <Upload
                  listType="picture-card"
                  fileList={fileList}
                  className=" w-full rounded-lg   hover:border-blue-400 hover:bg-blue-50"
                  multiple
                  
                  onRemove={(file) => {
                    setFileList((prev) =>
                      prev.filter((f) => f.uid !== file.uid)
                    );
                  }}
                  customRequest={async ({ file, onSuccess, onError }) => {
                    try {
                      const formData = new FormData();
                      formData.append("files", file as any); 

                      const res = await axiosAdmin.post(
                        "/upload/products",
                        formData,
                        {
                          headers: { "Content-Type": "multipart/form-data" },
                        }
                      );

                      if (res.data.status === "success") {
                        // ✅ Backend trả về mảng imageUrls
                        const imageUrl = res.data.imageUrls[0];

                        setFileList((prev) => [
                          ...prev,
                          {
                            uid: (file as any).uid,
                            name: (file as any).name,
                            status: "done",
                            url: `${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`,
                            thumbUrl: `${process.env.NEXT_PUBLIC_API_URL}${imageUrl}`,
                          },
                        ]);

                        onSuccess && onSuccess("ok");
                        notify("success", "Upload ảnh thành công");
                      }
                    } catch (err) {
                      console.error(err);
                      onError && onError(err as any);
                      notify("error", "Upload ảnh thất bại");
                    }
                  }}
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Thêm ảnh</div>
                  </div>
                </Upload>
              </Card>

              <Card title="⚙️ Thuộc tính sản phẩm" size="small">
                <Form.List name="details">
                  {(fields, { add, remove }) => (
                    <>
                      <div className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scroll">

                        {fields.map((field) => {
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
                              key={field.key}
                              className="p-3  rounded-lg bg-gray-50"
                            >
                              <div className="grid grid-cols-2 gap-2">
                                <Form.Item
                                  name={[field.name, "attribute_name"]}
                                  className="mb-2"
                                  rules={[
                                    {
                                      required: true,
                                      message: "Chọn thuộc tính",
                                    },
                                  ]}
                                >
                                  <Select
                                    placeholder="Chọn thuộc tính"
                                    options={attributeOptions.map((a) => ({
                                      label: a.attribute_name,
                                      value: a.attribute_name,
                                    }))}
                                  />
                                </Form.Item>

                                <Form.Item
                                  name={[field.name, "attribute_value"]}
                                  className="mb-2"
                                  rules={[
                                    { required: true, message: "Chọn giá trị" },
                                  ]}
                                >
                                  <Select
                                    mode="tags"
                                    placeholder="Chọn hoặc nhập giá trị"
                                  >
                                    {valuesForSelectedAttr.map((v) => (
                                      <Option key={v} value={v}>
                                        {v}
                                      </Option>
                                    ))}
                                  </Select>
                                </Form.Item>
                              </div>

                              <Button
                                type="text"
                                danger
                                size="small"
                                icon={<DeleteOutlined />}
                                onClick={() => remove(field.name)}
                              >
                                Xóa
                              </Button>
                            </div>
                          );
                        })}
                      </div>

                      <Button
                        type="dashed"
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                        className="mt-3"
                      >
                        Thêm thuộc tính
                      </Button>
                    </>
                  )}
                </Form.List>
              </Card>
            </div>
          </div>

          <Divider />

          <div className="flex justify-end gap-2">
            <Button icon={<CloseOutlined />} onClick={handleClose}>
              Hủy
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<SaveOutlined />}
            >
              Lưu thay đổi
            </Button>
          </div>
        </Form>
      )}
    </Modal>
  );
}
