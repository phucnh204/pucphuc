"use client";

import { useState, useEffect, useMemo } from "react";
import { useUserRole } from "@/app/hooks/useUserRole";
import CommonLayout from "@/components/layout-quan-ly/MainLayout";
import {
  Table,
  Button,
  Input,
  DatePicker,
  Space,
  Popconfirm,
  Select,
  Card,
  Tag,
  Row,
  Col,
  Statistic,
  Badge,
} from "antd";
import {
  SearchOutlined,
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  UserOutlined,
  PhoneOutlined,
  CalendarOutlined,
  FilterOutlined,
  ClearOutlined,
  TeamOutlined,
  ShoppingOutlined,
  SafetyOutlined,
} from "@ant-design/icons";
import moment from "moment";
import axiosAdmin from "@/app/libs/axiosAdmin";
import CustomerContractModal from "./Modal/CustomerContractModal";
import { notifyAction } from "@/app/libs/notify";
import { Divider } from "antd/lib";

const { RangePicker } = DatePicker;

export default function CustomerPage() {
  const role = useUserRole();
  const [contracts, setContracts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedContract, setSelectedContract] = useState<any>(null);

  // Filter state
  const [dateRange, setDateRange] = useState<
    [moment.Moment, moment.Moment] | null
  >(null);
  const [datePickerMode, setDatePickerMode] = useState<
    "date" | "month" | "year"
  >("date");
  const [staffFilter, setStaffFilter] = useState<string>("");
  const [customerNameFilter, setCustomerNameFilter] = useState<string>("");
  const [customerPhoneFilter, setCustomerPhoneFilter] = useState<string>("");

  const handleDelete = async (id: number) => {
    try {
      await axiosAdmin.delete(`/customer-care/${id}`);
      notifyAction("hợp đồng", "Xóa", true);
      fetchContracts();
    } catch {
      notifyAction("hợp đồng", "Xóa", false);
    }
  };

  const fetchContracts = async () => {
    setLoading(true);
    try {
      const res = await axiosAdmin.get("/customer-care");
      setContracts(res.data);
    } catch {
      notifyAction("danh sách hợp đồng", "Lấy", false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContracts();
  }, []);

  const handleRowClick = (record: any) => {
    setSelectedContract(record);
    setIsModalOpen(true);
  };

  const handleAddCustomer = () => {
    setSelectedContract(null);
    setIsModalOpen(true);
  };

  const clearFilters = () => {
    setDateRange(null);
    setStaffFilter("");
    setCustomerNameFilter("");
    setCustomerPhoneFilter("");
    setDatePickerMode("date");
  };

  // Filter dữ liệu
  const filteredContracts = useMemo(() => {
    return contracts.filter((c) => {
      let matchDate = true;

      if (dateRange && dateRange[0] && dateRange[1]) {
        const [start, end] = dateRange;
        const purchase = moment(c.purchaseDate, moment.ISO_8601).utcOffset(7);
        const startDate = start.clone().startOf(datePickerMode);
        const endDate = end.clone().endOf(datePickerMode);
        matchDate =
          purchase.isSameOrAfter(startDate) && purchase.isSameOrBefore(endDate);
      }

      const matchStaff = staffFilter
        ? c.staff.fullname?.toLowerCase().includes(staffFilter.toLowerCase())
        : true;

      const matchCustomerName = customerNameFilter
        ? c.customer.name
            ?.toLowerCase()
            .includes(customerNameFilter.toLowerCase())
        : true;

      const matchCustomerPhone = customerPhoneFilter
        ? c.customer.phone
            ?.toLowerCase()
            .includes(customerPhoneFilter.toLowerCase())
        : true;

      return matchDate && matchStaff && matchCustomerName && matchCustomerPhone;
    });
  }, [
    contracts,
    dateRange,
    datePickerMode,
    staffFilter,
    customerNameFilter,
    customerPhoneFilter,
  ]);

  // Statistics
  const stats = useMemo(() => {
    const total = filteredContracts.length;

    const activeWarranties = filteredContracts.filter((c) =>
      moment(c.warrantyEnd).isAfter(moment())
    ).length;

    const expiredWarranties = total - activeWarranties;

    // Đếm khách hàng duy nhất
    const uniqueCustomers = new Set(
      filteredContracts
        .filter((c) => c.customer?.name)
        .map((c) => c.customer.name.trim().toLowerCase())
    ).size;

    return { total, activeWarranties, expiredWarranties, uniqueCustomers };
  }, [filteredContracts]);

  const columns = [
    {
      title: "Khách hàng",
      dataIndex: ["customer", "name"],
      key: "customer",
      render: (name: string) => (
        <div className="flex items-center gap-2">
          <UserOutlined className="text-blue-500" />
          <span className="font-medium">{name}</span>
        </div>
      ),
    },
    {
      title: "Số điện thoại",
      dataIndex: ["customer", "phone"],
      key: "phone",
      render: (phone: string) => (
        <div className="flex items-center gap-2">
          <PhoneOutlined className="text-green-500" />
          <span>{phone}</span>
        </div>
      ),
    },
    {
      title: "Sản phẩm",
      dataIndex: ["product", "name"],
      key: "product",
      render: (name: string) => (
        <Tag color="blue" icon={<ShoppingOutlined />}>
          {name}
        </Tag>
      ),
    },
    {
      title: "Nhân viên",
      dataIndex: ["staff", "fullname"],
      key: "staff",
      render: (name: string) => <Tag color="purple">{name}</Tag>,
    },
    {
      title: "Ngày mua",
      dataIndex: "purchaseDate",
      key: "purchaseDate",
      render: (date: string) => (
        <div className="flex items-center gap-2">
          <CalendarOutlined className="text-orange-500" />
          <span>{moment(date).format("HH:mm - DD/MM/YYYY")}</span>
        </div>
      ),
    },
    {
      title: "Bảo hành",
      dataIndex: "warrantyEnd",
      key: "warrantyEnd",
      render: (date: string) => {
        const isExpired = moment(date).isBefore(moment());
        const daysLeft = moment(date).diff(moment(), "days");

        return (
          <div className="flex flex-col gap-1">
            <Tag
              color={isExpired ? "red" : daysLeft <= 30 ? "orange" : "green"}
              icon={<SafetyOutlined />}
            >
              {moment(date).format("DD/MM/YYYY")}
            </Tag>
            {!isExpired && (
              <span className="text-xs text-gray-500">Còn {daysLeft} ngày</span>
            )}
            {isExpired && <span className="text-xs text-red-500">Hết hạn</span>}
          </div>
        );
      },
    },
    {
      title: "Hành động",
      key: "action",
      fixed: "right" as const,
      width: 120,
      render: (_: any, record: any) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              handleRowClick(record);
            }}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xác nhận xóa"
            description="Bạn có chắc muốn xóa hợp đồng này?"
            onConfirm={(e) => {
              e?.stopPropagation();
              handleDelete(record.id);
            }}
            onCancel={(e) => e?.stopPropagation()}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Button
              danger
              size="small"
              icon={<DeleteOutlined />}
              onClick={(e) => e.stopPropagation()}
            >
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (!role) return <p>Loading...</p>;

  return (
    <CommonLayout role={role}>
      <div className=" space-y-6">
        {/* Statistics Cards */}
        <Row gutter={16}>
          <Col xs={24} sm={12} lg={6}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <Statistic
                title="Tổng hợp đồng"
                value={stats.total}
                prefix={<ShoppingOutlined className="text-blue-500" />}
                valueStyle={{ color: "#3f8600" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <Statistic
                title="Khách hàng"
                value={stats.uniqueCustomers}
                prefix={<TeamOutlined className="text-purple-500" />}
                valueStyle={{ color: "#8b5cf6" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <Statistic
                title="BH còn hiệu lực"
                value={stats.activeWarranties}
                prefix={<SafetyOutlined className="text-green-500" />}
                valueStyle={{ color: "#10b981" }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <Statistic
                title="BH hết hạn"
                value={stats.expiredWarranties}
                prefix={<SafetyOutlined className="text-red-500" />}
                valueStyle={{ color: "#ef4444" }}
              />
            </Card>
          </Col>
        </Row>

        {/* Filters & Actions */}
        <div className="shadow-lg mb-4 p-2">
          <div className="space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 mb-1">
                  Chăm sóc khách hàng
                </h1>
                <p className="text-gray-500 text-sm">
                  Quản lý hợp đồng và bảo hành sản phẩm
                </p>
              </div>
              <Button
                type="primary"
                size="large"
                icon={<PlusOutlined />}
                onClick={handleAddCustomer}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
              >
                Thêm KH + Hợp đồng
              </Button>
            </div>

            <Divider className="mb-2" />

            <Space className="w-full gap-x-1">
              <Input
                placeholder="Tìm theo tên nhân viên"
                value={staffFilter}
                onChange={(e) => setStaffFilter(e.target.value)}
                prefix={<SearchOutlined />}
                allowClear
                style={{ width: 200 }}
                className="rounded-lg"
              />
              <Input
                placeholder="Tìm theo tên khách hàng"
                value={customerNameFilter}
                onChange={(e) => setCustomerNameFilter(e.target.value)}
                prefix={<UserOutlined />}
                allowClear
                style={{ width: 200 }}
                className="rounded-lg"
              />
              <Input
                placeholder="Tìm theo số điện thoại"
                value={customerPhoneFilter}
                onChange={(e) => setCustomerPhoneFilter(e.target.value)}
                prefix={<PhoneOutlined />}
                allowClear
                style={{ width: 200 }}
                className="rounded-lg"
              />
              <Select
                value={datePickerMode}
                onChange={(val) => setDatePickerMode(val as any)}
                style={{ width: 95 }}
                suffixIcon={<FilterOutlined />}
              >
                <Select.Option value="date">
                  <CalendarOutlined /> Ngày
                </Select.Option>
                <Select.Option value="month">
                  <CalendarOutlined /> Tháng
                </Select.Option>
                <Select.Option value="year">
                  <CalendarOutlined /> Năm
                </Select.Option>
              </Select>

              <RangePicker
                picker={datePickerMode}
                value={dateRange as any}
                onChange={(dates) =>
                  setDateRange(dates as [moment.Moment, moment.Moment] | null)
                }
                placeholder={["Từ ngày", "Đến ngày"]}
                className="rounded-lg"
                style={{ minWidth: 250 }}
              />
              <Button
                onClick={clearFilters}
                icon={<ClearOutlined />}
                className="rounded-lg"
              >
                Xóa bộ lọc
              </Button>
            </Space>

            {/* Active Filters Display */}
            {(dateRange ||
              staffFilter ||
              customerNameFilter ||
              customerPhoneFilter) && (
              <div className="flex flex-wrap gap-2 pt-2 border-t">
                <span className="text-sm text-gray-500 self-center">
                  Đang lọc:
                </span>
                {dateRange && (
                  <Tag closable onClose={() => setDateRange(null)} color="blue">
                    📅 {dateRange[0].format("DD/MM/YYYY")} -{" "}
                    {dateRange[1].format("DD/MM/YYYY")}
                  </Tag>
                )}
                {staffFilter && (
                  <Tag
                    closable
                    onClose={() => setStaffFilter("")}
                    color="purple"
                  >
                    👤 NV: {staffFilter}
                  </Tag>
                )}
                {customerNameFilter && (
                  <Tag
                    closable
                    onClose={() => setCustomerNameFilter("")}
                    color="green"
                  >
                    👥 KH: {customerNameFilter}
                  </Tag>
                )}
                {customerPhoneFilter && (
                  <Tag
                    closable
                    onClose={() => setCustomerPhoneFilter("")}
                    color="orange"
                  >
                    📞 SĐT: {customerPhoneFilter}
                  </Tag>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Table */}
        <Card className="shadow-lg">
          <div className="mb-4 flex justify-between items-center">
            <h3 className="text-lg font-semibold">
              Danh sách hợp đồng ({filteredContracts.length})
            </h3>
            {filteredContracts.length !== contracts.length && (
              <Badge
                count={filteredContracts.length}
                showZero
                style={{ backgroundColor: "#52c41a" }}
              >
                <span className="text-sm text-gray-500 pr-3">
                  (Đã lọc từ {contracts.length} hợp đồng)
                </span>
              </Badge>
            )}
          </div>

          <Table
            className="cursor-pointer"
            columns={columns}
            dataSource={filteredContracts}
            loading={loading}
            rowKey="id"
            onRow={(record) => ({
              onClick: (e) => {
                e.stopPropagation();
                handleRowClick(record);
              },
            })}
            pagination={{
              pageSize: 10,
              // showSizeChanger: true,
              showTotal: (total) => `Tổng ${total} hợp đồng`,
              // pageSizeOptions: ["10", "20", "50"],
            }}
            // scroll={{ x: 1200 }}
            locale={{
              emptyText:
                dateRange ||
                staffFilter ||
                customerNameFilter ||
                customerPhoneFilter
                  ? "Không tìm thấy hợp đồng phù hợp"
                  : "Chưa có hợp đồng nào",
            }}
          />
        </Card>
      </div>

      <CustomerContractModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedContract(null);
        }}
        onRefresh={fetchContracts}
        contract={selectedContract}
      />
    </CommonLayout>
  );
}
