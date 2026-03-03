"use client";

import {useState, useMemo} from "react";
import {useUserRole} from "@/app/hooks/useUserRole";
import CommonLayout from "@/components/layout-quan-ly/MainLayout";
import {useQuery} from "@tanstack/react-query";
import {
    Tabs,
    Table,
    Button,
    Input,
    Select,
    Space,
    Popconfirm,
    Card,
    Tag,
    Image,
    Statistic,
    Row,
    Col,
    Badge,
} from "antd";
import {
    SearchOutlined,
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    EyeOutlined,
    FilterOutlined,
    DollarOutlined,
    InboxOutlined,
    AppstoreOutlined,
} from "@ant-design/icons";
import axiosAdmin from "@/app/libs/axiosConfig";
import axiosInstance from "@/app/libs/axiosConfig";
import ProductDetailModal from "./Modal/ProductDetailModal";
import AddProductModal from "./Modal/AddProductModal";
import {Category, Product} from "./type";
import {notifyAction} from "@/app/libs/notify";

const {Option} = Select;

// Fetch functions
const fetchProducts = async () => {
    const res = await axiosAdmin.get("/admin/products");
    return res.data.data as Product[];
};
const fetchCategories = async () => {
    const res = await axiosInstance.get("/categories");
    return res.data || [];
};
const fetchBrands = async () => {
    const res = await axiosInstance.get("/brands");
    return Array.isArray(res.data) ? res.data : [];
};

export default function ProductPage() {
    const role = useUserRole();

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Filters
    const [searchText, setSearchText] = useState("");
    const [filterCategory, setFilterCategory] = useState<string>("all");
    const [filterBrand, setFilterBrand] = useState<string>("all");
    const [priceMin, setPriceMin] = useState<string>("");
    const [priceMax, setPriceMax] = useState<string>("");
    const [sortPrice, setSortPrice] = useState<
        "asc" | "desc" | "newest" | "oldest" | ""
    >("");

    // Queries
    const {
        data: products = [],
        isLoading: loadingProducts,
        refetch,
    } = useQuery({
        queryKey: ["products"],
        queryFn: fetchProducts,
    });
    const {data: categories = [], isLoading: loadingCategories} = useQuery({
        queryKey: ["categories"],
        queryFn: fetchCategories,
    });
    const {data: brands = [], isLoading: loadingBrands} = useQuery({
        queryKey: ["brands"],
        queryFn: fetchBrands,
    });

    // Filtered products
    const filteredProducts = useMemo(() => {
        return products
            .filter((p) => p.isActive ?? true) //p.quantity > 0 &&
            .filter(
                (p) =>
                    p.name.toLowerCase().includes(searchText.toLowerCase()) ||
                    p.brand?.name.toLowerCase().includes(searchText.toLowerCase())
            )
            .filter((p) =>
                filterCategory !== "all"
                    ? p.category?.id.toString() === filterCategory
                    : true
            )
            .filter((p) =>
                filterBrand !== "all" ? p.brand?.id.toString() === filterBrand : true
            )
            .filter((p) => (priceMin ? Number(p.price) >= Number(priceMin) : true))
            .filter((p) => (priceMax ? Number(p.price) <= Number(priceMax) : true))
            .sort((a, b) => {
                if (sortPrice === "asc") return Number(a.price) - Number(b.price);
                if (sortPrice === "desc") return Number(b.price) - Number(a.price);
                if (sortPrice === "newest")
                    return (
                        new Date(b.imported_at).getTime() -
                        new Date(a.imported_at).getTime()
                    );
                if (sortPrice === "oldest")
                    return (
                        new Date(a.imported_at).getTime() -
                        new Date(b.imported_at).getTime()
                    );
                return 0;
            });
    }, [
        products,
        searchText,
        filterCategory,
        filterBrand,
        priceMin,
        priceMax,
        sortPrice,
    ]);

    // Statistics
    const totalProducts = products.filter((p) => p.isActive ?? true).length; //p.quantity > 0 &&
    const totalValue = products
        .filter((p) => p.isActive ?? true) // p.quantity > 0 &&
        .reduce((sum, p) => sum + Number(p.price) * p.quantity, 0);
    const totalStock = products
        .filter((p) => p.isActive ?? true) // p.quantity > 0 &&
        .reduce((sum, p) => sum + p.quantity, 0);

    if (!role) return <p>Loading role...</p>;
    if (loadingProducts || loadingCategories || loadingBrands)
        return <p>Đang tải dữ liệu...</p>;

    const showModal = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };
    const handleClose = () => {
        setIsModalOpen(false);
        setSelectedProduct(null);
    };

    const handleDelete = async (id: number) => {
        try {
            await axiosAdmin.delete(`/admin/products/${id}`);
            refetch();
            notifyAction("sản phẩm", "Xóa", true);
        } catch (err: any) {
            console.error(err);
            notifyAction("sản phẩm", "Xóa", false, {
                description: "Sản phẩm hiện đang có hợp đồng với sản phẩm này.",
            });
        }
    };

    const columns = [
        {
            title: "Hình ảnh",
            key: "image",
            width: 100,
            render: (_: any, record: Product) =>
                record.image ? (
                    <Image
                        src={`${process.env.NEXT_PUBLIC_API_URL}${record.image}`}
                        alt={record.name}
                        width={60}
                        height={60}
                        style={{objectFit: "cover", borderRadius: "8px"}}
                        preview={{
                            mask: <EyeOutlined style={{fontSize: 16}}/>,
                        }}
                    />
                ) : (
                    <div className="w-[60px] h-[60px] bg-gray-200 rounded-lg flex items-center justify-center">
                        <InboxOutlined className="text-gray-400 text-xl"/>
                    </div>
                ),
        },
        {
            title: "Tên sản phẩm",
            dataIndex: "name",
            key: "name",
            render: (_: any, record: Product) => (
                <span
                    // type="link"
                    // onClick={() => showModal(record)}
                    className="font-medium text-left p-0"
                    style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        // overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "normal",
                    }}
                >
          {record.name}
        </span>
            ),
        },
        // {
        //   title: "Danh mục",
        //   dataIndex: ["category", "name"],
        //   key: "category",
        //   render: (name: string) => (
        //     <Tag color="blue" icon={<AppstoreOutlined />}>
        //       {name}
        //     </Tag>
        //   ),
        // },
        // {
        //   title: "Thương hiệu",
        //   dataIndex: ["brand", "name"],
        //   key: "brand",
        //   render: (name: any) =>
        //     name ? <Tag color="purple">{name}</Tag> : <Tag color="default">-</Tag>,
        // },
        {
            title: "Người nhập",
            dataIndex: ["imported_by", "fullname"],
            key: "imported_by",
            render: (name: string) => <Tag color="gold">{name ?? "-"}</Tag>,
        },
        {
            title: "Giá",
            dataIndex: "price",
            key: "price",
            align: "right" as const,
            render: (price: any) => (
                <span className="font-semibold text-green-600">
          {Number(price).toLocaleString()} 
        </span>
            ),
        },
        {
            title: "Số lượng",
            dataIndex: "quantity",
            key: "quantity",
            align: "center" as const,
            render: (qty: number) => (
                <Badge
                    count={qty}
                    showZero
                    color={qty > 10 ? "green" : qty > 0 ? "orange" : "red"}
                    style={{fontSize: "12px"}}
                />
            ),
        },
        {
            title: "Ngày nhập",
            dataIndex: "imported_at",
            key: "imported_at",
            render: (date: any) => (
                <Tag color="cyan">{new Date(date).toLocaleDateString("vi-VN")}</Tag>
            ),
        },
        {
            title: "IMEI",
            key: "imei",
            render: (_: any, record: Product) => (<Tag color="lime" style={{fontWeight: 500}}>
                {record.imei || "-"}
            </Tag>),
        },
        {
            title: "Serial Number",
            key: "serial_number",
            render: (_: any, record: Product) => (<Tag color="green" style={{fontWeight: 500}}>
                {record.serial_number || "-"}
            </Tag>),
        },

        {
            title: "Hành động",
            key: "action",
            fixed: "right" as const,
            width: 150,
            render: (_: any, record: Product) => (
                <Space size="small">
                    <Button
                        type="primary"
                        size="small"
                        icon={<EditOutlined/>}
                        onClick={() => showModal(record)}
                    >
                        Sửa
                    </Button>
                    <Popconfirm
                        title="Xác nhận xóa"
                        description={`Bạn có chắc muốn xóa sản phẩm "${record.name}"?`}
                        onConfirm={(e) => {
                            e?.stopPropagation();
                            handleDelete(record.id);
                        }}
                        onCancel={(e) => e?.stopPropagation()}
                        okText="Xóa"
                        cancelText="Hủy"
                        okButtonProps={{danger: true}}
                    >
                        <Button
                            danger
                            size="small"
                            icon={<DeleteOutlined/>}
                            onClick={(e) => e.stopPropagation()}
                        >
                            Xóa
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const items = [
        {
            key: "all",
            label: `Tất cả`,
            count: filteredProducts.length,
            children: (
                <Table
                    columns={columns}
                    dataSource={filteredProducts}
                    rowKey="id"
                    onRow={(record) => ({
                        onClick: () => showModal(record),
                    })}
                    pagination={{
                        pageSize: 10,
                        // showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} sản phẩm`,
                    }}
                    // scroll={{ x: 1200 }}
                />
            ),
        },
        ...categories.map((cat: Category) => ({
            key: cat.slug,
            label: cat.name,
            count: filteredProducts.filter((p) => p.category?.id === cat.id).length,
            children: (
                <Table
                    columns={columns}
                    dataSource={filteredProducts.filter((p) => p.category?.id === cat.id)}
                    rowKey="id"
                    pagination={{
                        pageSize: 10,
                        // showSizeChanger: true,
                        showTotal: (total) => `Tổng ${total} sản phẩm`,
                    }}
                    // scroll={{ x: 1200 }}
                />
            ),
        })),
    ];

    return (
        <CommonLayout role={role}>
            <div className=" space-y-6">
                {/* Statistics Cards */}

                {/* Filters */}
                <div className=" shadow mb-4 p-2 ">
                    <div className="space-y-4">
                        <div className="flex justify-between  gap-2">
                            <h1 className="text-2xl font-bold text-gray-800">
                                Sản phẩm
                            </h1>
                            <div className="flex space-x-5"><Space wrap size="middle" className="w-full">
                                <Input
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                    placeholder="Tìm kiếm sản phẩm hoặc thương hiệu..."
                                    prefix={<SearchOutlined/>}
                                    allowClear
                                    style={{width: 200}}
                                />


                                <Select
                                    value={sortPrice}
                                    onChange={setSortPrice}
                                    style={{width: 190}}
                                    placeholder="Sắp xếp"
                                >
                                    <Option value="">Mặc định</Option>
                                    <Option value="asc">Giá tăng dần</Option>
                                    <Option value="desc">Giá giảm dần</Option>
                                    <Option value="newest">Mới nhất</Option>
                                    <Option value="oldest">Cũ nhất</Option>
                                </Select>
                            </Space>
                                <Button
                                    // type=""
                                    size="middle"
                                    icon={<PlusOutlined/>}
                                    onClick={() => setIsAddModalOpen(true)}
                                    className=""
                                >
                                    Thêm sản phẩm mới
                                </Button>
                            </div>
                        </div>

                        {/* Search and Filters */}

                    </div>
                </div>

                {/* Tabs */}
                <Card className="shadow-lg">
                    <Tabs
                        items={items.map((item) => ({
                            key: item.key,
                            label: (
                                <span className="flex items-center gap-1">
                  {item.label}
                                    <Badge
                                        count={item.count}
                                        showZero
                                        style={{backgroundColor: "#1890ff"}}
                                    />
                </span>
                            ),
                            children: item.children,
                        }))}
                        type="card"
                    />

                </Card>
            </div>

            {/* Modals */}
            <ProductDetailModal
                selectedProduct={selectedProduct}
                isModalOpen={isModalOpen}
                handleClose={handleClose}
                refetch={refetch}
            />
            {isAddModalOpen && (
                <AddProductModal
                    isModalOpen={isAddModalOpen}
                    handleClose={() => setIsAddModalOpen(false)}
                    refetch={refetch}
                    categories={categories}
                    brands={brands || []}
                />
            )}
        </CommonLayout>
    );
}
