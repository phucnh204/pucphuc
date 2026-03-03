"use client";

import { FC, useEffect, useState } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Typography,
  Row,
  Col,
  ConfigProvider,
  Button,
  Card,
  Divider,
  Space,
  Tag,
  Badge,
} from "antd";
import {
  UserOutlined,
  PhoneOutlined,
  CalendarOutlined,
  UserSwitchOutlined,
  ShoppingOutlined,
  SaveOutlined,
  PlusOutlined,
  SafetyOutlined,
  EditOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import moment from "moment";
import viVN from "antd/locale/vi_VN";
import axiosAdmin from "@/app/libs/axiosAdmin";
import { notify, notifyAction } from "@/app/libs/notify";
import { ListPlus, Users } from "lucide-react";


const { Option } = Select;
const { Title, Text } = Typography;

interface Product {
  id: number;
  name: string;
  quantity?: number;
}

interface CustomerContractModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRefresh: () => void;
  contract?: any;
}

const CustomerContractModal: FC<CustomerContractModalProps> = ({
  isOpen,
  onClose,
  onRefresh,
  contract,
}) => {
  const staff = JSON.parse(sessionStorage.getItem("user") || "{}");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [newProductName, setNewProductName] = useState("");
  const [newProduct, setNewProduct] = useState<Product | null>(null);

  const [form] = Form.useForm();

  const handleAddNewProduct = async () => {
    if (!newProductName.trim()) {
      notify("warning", "Vui lòng nhập tên sản phẩm");
      return;
    }
    try {
      const res = await axiosAdmin.post("/admin/products", {
        name: newProductName.trim(),
        price: 0,
        quantity: 1,
        category_id: 5,
      });
      const createdProduct = res.data.product;
      setProducts((prev) => [...prev, createdProduct]);
      form.setFieldsValue({ productId: createdProduct.id });
      setNewProduct(createdProduct);
      setNewProductName("");
      notify("success", `Đã thêm sản phẩm "${createdProduct.name}"`);
    } catch (err) {
      notify("error", "Thêm sản phẩm thất bại");
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axiosAdmin.get("/admin/products");
      setProducts(res.data.data);
    } catch (err) {
      notify("error", "Lấy danh sách sản phẩm thất bại!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (isOpen) {
      if (contract) {
        form.setFieldsValue({
          customerName: contract.customer.name,
          customerPhone: contract.customer.phone,
          productId: contract.product.id,
          staffId: contract.staff.id,
          warrantyEnd: moment(contract.warrantyEnd),
          purchaseDate: moment(contract.purchaseDate),
        });
      } else {
        form.resetFields();
        form.setFieldsValue({
          staffId: staff.id,
          purchaseDate: moment(),
        });
      }
    }
  }, [isOpen, contract, form, staff.id]);

  const handleSubmit = async (values: any) => {
    const selectedProduct =
      products.find((p) => p.id === values.productId) || newProduct;
    if (!selectedProduct) {
      notify("error", "Sản phẩm không tồn tại!");
      return;
    }
    if ((selectedProduct.quantity || 0) < 1) {
      notify("error", "Sản phẩm đã hết hàng. Vui lòng chọn sản phẩm khác!");
      return;
    }

    setSubmitLoading(true);
    try {
      if (contract) {
        await axiosAdmin.patch(`/customer-care/update/${contract.id}`, {
          customerName: values.customerName,
          customerPhone: values.customerPhone,
          productId: selectedProduct.id,
          warrantyEnd: values.warrantyEnd.toISOString(),
        });
        notifyAction("hợp đồng", "Cập nhật", true);
      } else {
        await axiosAdmin.post("/customer-care/create", {
          customerName: values.customerName,
          customerPhone: values.customerPhone,
          productId: selectedProduct.id,
          staffId: staff.id,
          purchaseDate: moment().toISOString(),
          warrantyEnd: values.warrantyEnd.toISOString(),
        });
        notifyAction("khách hàng + hợp đồng", "Thêm", true);
      }
      onClose();
      onRefresh();
    } catch {
      notifyAction(
        contract ? "hợp đồng" : "khách hàng + hợp đồng",
        "Thao tác",
        false
      );
    } finally {
      setSubmitLoading(false);
    }
  };

  const selectedProductId = Form.useWatch('productId', form);
  const selectedProduct = products.find(p => p.id === selectedProductId);

  return (
    <ConfigProvider locale={viVN}>
      <Modal
        // destroyOnClose={false}
        forceRender
        open={isOpen}
        onCancel={onClose}
        footer={null}
        width={900}
        centered
        title={
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 ${contract ? 'bg-gradient-to-br from-orange-500 to-red-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600'} rounded-lg flex items-center justify-center`}>
              {contract ? (
                <EditOutlined className="text-white text-lg" />
              ) : (
                <PlusOutlined className="text-white text-lg" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800 m-0">
                {contract ? "Chỉnh sửa hợp đồng" : "Thêm khách hàng & hợp đồng"}
              </h2>
              <p className="text-sm text-gray-500 m-0">
                {contract 
                  ? `ID: #${contract.id} • Cập nhật thông tin hợp đồng`
                  : 'Tạo hợp đồng mới cho khách hàng'
                }
              </p>
            </div>
          </div>
        }
      >
        <Divider className="my-4" />

        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={24}>
            {/* LEFT COLUMN - Customer Info */}
            <Col span={12}>
              <Card 
                className="shadow-md border-l-4 border-l-blue-500 h-full"
                styles={{ body: { padding: '20px' } }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Users />
                  <h3 className="text-lg font-semibold m-0">Thông tin khách hàng</h3>
                </div>

                <Form.Item
                  name="customerName"
                  label={<span className="font-medium text-gray-700">Tên khách hàng</span>}
                  rules={[
                    { required: true, message: "Vui lòng nhập tên khách hàng" },
                    { min: 2, message: "Tên phải có ít nhất 2 ký tự" }
                  ]}
                >
                  <Input 
                    prefix={<UserOutlined className="text-blue-500" />}
                    placeholder="Nguyễn Văn A" 
                    size="large"
                    className="rounded-lg"
                  />
                </Form.Item>

                <Form.Item
                  name="customerPhone"
                  label={<span className="font-medium text-gray-700">Số điện thoại</span>}
                  rules={[
                    { required: true, message: "Vui lòng nhập số điện thoại" },
                    {
                      pattern: /^[0-9]{10,11}$/,
                      message: "Số điện thoại phải có 10-11 chữ số",
                    },
                  ]}
                >
                  <Input
                    prefix={<PhoneOutlined className="text-green-500" />}
                    type="tel"
                    placeholder="0123456789"
                    size="large"
                    maxLength={11}
                    className="rounded-lg"
                  />
                </Form.Item>

                <Form.Item
                  name="productId"
                  label={<span className="font-medium text-gray-700">Sản phẩm mua</span>}
                  rules={[{ required: true, message: "Vui lòng chọn sản phẩm" }]}
                >
                  <Select
                    placeholder="Tìm kiếm hoặc chọn sản phẩm"
                    showSearch
                    size="large"
                    optionFilterProp="label"
                    loading={loading}
                    className="rounded-lg"
                    suffixIcon={<ShoppingOutlined />}
                    dropdownRender={(menu) => (
                      <>
                        {menu}
                        <Divider className="my-2" />
                        <div className="p-3">
                          <Space.Compact style={{ width: '100%' }}>
                            <Input
                              placeholder="Nhập tên sản phẩm mới..."
                              value={newProductName}
                              onChange={(e) => setNewProductName(e.target.value)}
                              onPressEnter={handleAddNewProduct}
                              prefix={<PlusOutlined className="text-blue-500" />}
                            />
                            <Button
                              type="primary"
                              onClick={handleAddNewProduct}
                              icon={<PlusOutlined />}
                            >
                              Thêm
                            </Button>
                          </Space.Compact>
                        </div>
                      </>
                    )}
                  >
                    {products
                      .filter((p) => (p.quantity ?? 0) > 0)
                      .map((p) => (
                        <Option key={p.id} value={p.id} label={p.name}>
                          <div className="flex items-center justify-between">
                            <span>{p.name}</span>
                            <Tag color={p.quantity && p.quantity > 10 ? "green" : "orange"}>
                              SL: {p.quantity}
                            </Tag>
                          </div>
                        </Option>
                      ))}
                  </Select>
                </Form.Item>

                {selectedProduct && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-2">
                      <InfoCircleOutlined className="text-blue-500" />
                      <Text strong className="text-blue-700">Thông tin sản phẩm</Text>
                    </div>
                    <Space direction="vertical" size="small">
                      <Text className="text-sm">
                        <span className="font-medium">Tên:</span> {selectedProduct.name}
                      </Text>
                      <Text className="text-sm">
                        <span className="font-medium">Tồn kho:</span>{' '}
                        <Tag color={selectedProduct.quantity && selectedProduct.quantity > 10 ? "green" : "orange"}>
                          {selectedProduct.quantity} sản phẩm
                        </Tag>
                      </Text>
                    </Space>
                  </div>
                )}
              </Card>
            </Col>

            {/* RIGHT COLUMN - Contract Info */}
            <Col span={12}>
              <Card 
                className="shadow-md border-l-4 border-l-purple-500 h-full"
                styles={{ body: { padding: '20px' } }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <ListPlus />
                  <h3 className="text-lg font-semibold m-0">Thông tin hợp đồng</h3>
                </div>

                <Form.Item 
                  label={<span className="font-medium text-gray-700">Nhân viên phụ trách</span>}
                >
                  <Input
                    prefix={<UserSwitchOutlined className="text-purple-500" />}
                    value={staff.fullname}
                    disabled
                    size="large"
                    className="rounded-lg"
                    style={{ 
                      backgroundColor: "#f9fafb", 
                      fontWeight: 500,
                      color: '#374151'
                    }}
                  />
                </Form.Item>

                <Form.Item 
                  label={<span className="font-medium text-gray-700">Ngày mua hàng</span>}
                >
                  <Input
                    prefix={<CalendarOutlined className="text-orange-500" />}
                    value={moment(
                      form.getFieldValue("purchaseDate") || undefined
                    ).format("DD/MM/YYYY - HH:mm")}
                    disabled
                    size="large"
                    className="rounded-lg"
                    style={{ 
                      backgroundColor: "#f9fafb", 
                      fontWeight: 500,
                      color: '#374151'
                    }}
                  />
                </Form.Item>

                <Form.Item
                  name="warrantyEnd"
                  label={<span className="font-medium text-gray-700">Ngày hết hạn bảo hành</span>}
                  rules={[
                    {
                      required: !contract,
                      message: "Vui lòng chọn ngày kết thúc bảo hành",
                    },
                    {
                      validator: (_, value) => {
                        if (!value) return Promise.resolve();
                        if (value.isBefore(moment(), 'day')) {
                          return Promise.reject('Ngày bảo hành phải sau ngày hiện tại');
                        }
                        return Promise.resolve();
                      }
                    }
                  ]}
                  tooltip="Chọn ngày hết hạn bảo hành cho sản phẩm"
                >
                  <DatePicker
                    style={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    size="large"
                    disabled={!!contract}
                    className="rounded-lg"
                    placeholder="Chọn ngày hết hạn"
                    suffixIcon={<SafetyOutlined className="text-green-500" />}
                    disabledDate={(current) => {
                      return current && current < moment().startOf('day');
                    }}
                  />
                </Form.Item>

                {form.getFieldValue('warrantyEnd') && (
                  <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-2">
                      <SafetyOutlined className="text-green-500" />
                      <Text strong className="text-green-700">Thời gian bảo hành</Text>
                    </div>
                    <Space direction="vertical" size="small">
                      <Text className="text-sm">
                        <span className="font-medium">Từ ngày:</span>{' '}
                        {moment().format('DD/MM/YYYY')}
                      </Text>
                      <Text className="text-sm">
                        <span className="font-medium">Đến ngày:</span>{' '}
                        {form.getFieldValue('warrantyEnd')?.format('DD/MM/YYYY')}
                      </Text>
                      <Text className="text-sm">
                        <span className="font-medium">Thời gian:</span>{' '}
                        <Badge 
                          count={`${form.getFieldValue('warrantyEnd')?.diff(moment(), 'days')} ngày`}
                          style={{ backgroundColor: '#52c41a' }}
                        />
                      </Text>
                    </Space>
                  </div>
                )}
              </Card>
            </Col>
          </Row>

          <Divider className="my-4" />

          {/* Footer Actions */}
          <div className="flex justify-between items-center">
            <Text type="secondary" className="text-sm">
              {contract 
                ? '💡 Cập nhật thông tin sẽ có hiệu lực ngay lập tức'
                : '💡 Hợp đồng sẽ được tạo với thông tin bên trên'
              }
            </Text>
            <Space size="middle">
              <Button 
                size="large" 
                onClick={onClose}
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
                  contract 
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700'
                    : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700'
                } border-none`}
              >
                {contract ? 'Cập nhật' : 'Tạo hợp đồng'}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </ConfigProvider>
  );
};

export default CustomerContractModal;