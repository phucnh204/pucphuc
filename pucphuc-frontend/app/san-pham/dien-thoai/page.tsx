"use client";

import React, {useState, useEffect, useMemo} from "react";
import {
    Gift,
    Smartphone,
    Cpu,
    MemoryStick,
    Battery,
    Camera,
} from "lucide-react";
import {motion} from "framer-motion";
import {Divider, Pagination, Select} from "antd";
import {useProductsByCategory} from "@/app/hooks/useProducts";
import Link from "next/link";

type Product = {
    id: number;
    name: string;
    price: string;
    oldPrice?: string;
    discount?: number;
    image: string;
    gift?: string | null;
    details?: { attribute_name: string; attribute_value: string }[];
};

export default function DienThoai() {
    const [page, setPage] = useState(1);
    const limit = 6;
    const [brandFilter, setBrandFilter] = useState<string>("all");
    const [priceSort, setPriceSort] = useState<string>("default");
    const categorySlug = "dien-thoai";

    // const {
    //     data: productsData,
    //     isLoading,
    //     isError,
    // } = useProductsByCategory(categorySlug, page, limit);
    const { data, isLoading, isError } = useProductsByCategory(
        categorySlug,
        1,
        1000
    );

    const allProducts = (data as any)?.data || [];

    // const products = (productsData as any)?.data || [];
    // const total = (productsData as any)?.total || 0;

    // SEO: Dynamic meta tags update
    useEffect(() => {
        // Update page title
        document.title = "Mua Điện đã qua sử dụng Giá Rẻ | Hổ Trợ Trả Góp Qua Thẻ Tín Dụng - [Cửa hàng Nhu Tân]";

        // Update meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute("content", "Mua điện thoại đã qua sử dụng giá tốt nhất 2025. iPhone, Samsung, Xiaomi, OPPO, Vivo giảm giá sốc. Hổ trợ trả góp qua thẻ tín dụng.");
        } else {
            const meta = document.createElement('meta');
            meta.name = "description";
            meta.content = "Mua điện thoại đã qua sử dụng giá tốt nhất 2025. iPhone, Samsung, Xiaomi, OPPO, Vivo giảm giá sốc. Hổ trợ trả góp qua thẻ tín dụng";
            document.head.appendChild(meta);
        }

        // Update keywords
        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) {
            metaKeywords.setAttribute("content", "điện thoại, mua điện thoại, điện thoại giá rẻ, iPhone, Samsung Galaxy, smartphone, điện thoại chính hãng, điện thoại trả góp");
        } else {
            const meta = document.createElement('meta');
            meta.name = "keywords";
            meta.content = "điện thoại, mua điện thoại, điện thoại giá rẻ, iPhone, Samsung Galaxy, smartphone, điện thoại chính hãng, điện thoại trả góp";
            document.head.appendChild(meta);
        }

        // Update Open Graph tags
        const updateOgTag = (property: string, content: string) => {
            let tag = document.querySelector(`meta[property="${property}"]`);
            if (tag) {
                tag.setAttribute("content", content);
            } else {
                tag = document.createElement('meta');
                tag.setAttribute("property", property);
                tag.setAttribute("content", content);
                document.head.appendChild(tag);
            }
        };
        const addSchema = (id: string, schema: any) => {
            let script = document.getElementById(id) as HTMLScriptElement | null;

            if (!script) {
                script = document.createElement("script") as HTMLScriptElement;
                script.id = id;
                script.type = "application/ld+json";
                document.head.appendChild(script);
            }
        };

        updateOgTag("og:title", "Mua Điện đã qua sử dụng Giá Rẻ | Hổ Trợ Trả Góp Qua Thẻ Tín Dụng - [Cửa hàng Nhu Tân]");
        updateOgTag("og:description", "Điện thoại đã qua sử dụng giá tốt. iPhone, Samsung, Xiaomi... Hổ trợ trả góp qua thẻ tín dụng.");
        updateOgTag("og:type", "website");
        updateOgTag("og:locale", "vi_VN");

    }, []);

    // SEO: Add structured data
    // useEffect(() => {
    //     if (products.length === 0) return;
    //
    //     // Breadcrumb Schema
    //     const breadcrumbSchema = {
    //         "@context": "https://schema.org",
    //         "@type": "BreadcrumbList",
    //         "itemListElement": [
    //             {
    //                 "@type": "ListItem",
    //                 "position": 1,
    //                 "name": "Trang chủ",
    //                 "item": typeof window !== 'undefined' ? window.location.origin : ""
    //             },
    //             {
    //                 "@type": "ListItem",
    //                 "position": 2,
    //                 "name": "Điện thoại",
    //                 "item": typeof window !== 'undefined' ? window.location.href : ""
    //             }
    //         ]
    //     };
    //
    //     // Product List Schema
    //     const productListSchema = {
    //         "@context": "https://schema.org",
    //         "@type": "ItemList",
    //         "itemListElement": products.map((item: any, index: number) => ({
    //             "@type": "ListItem",
    //             "position": index + 1,
    //             "item": {
    //                 "@type": "Product",
    //                 "name": item.name,
    //                 "image": item.images?.find((img: any) => img.is_main)?.url,
    //                 "offers": {
    //                     "@type": "Offer",
    //                     "price": item.price,
    //                     "priceCurrency": "VND",
    //                     "availability": "https://schema.org/InStock"
    //                 }
    //             }
    //         }))
    //     };
    //
    //     const addSchema = (id: string, schema: any) => {
    //         let script = document.getElementById(id) as HTMLScriptElement | null;
    //
    //         if (!script) {
    //             script = document.createElement("script") as HTMLScriptElement;
    //             script.id = id;
    //             script.type = "application/ld+json";
    //             document.head.appendChild(script);
    //         }
    //
    //         script.textContent = JSON.stringify(schema);
    //     };
    //
    //     addSchema('breadcrumb-schema', breadcrumbSchema);
    //     addSchema('product-list-schema', productListSchema);
    //
    //     // Cleanup
    //     return () => {
    //         document.getElementById('breadcrumb-schema')?.remove();
    //         document.getElementById('product-list-schema')?.remove();
    //     };
    // }, [products]);

    // if (!isLoading && allProducts.length === 0) return null;

    const normalizeName = (name: string) => name.toLowerCase();

    const filteredProducts = useMemo(() => {
        let result = [...allProducts];

        if (brandFilter !== "all") {
            result = result.filter((item: any) => {
                const name = item.name.toLowerCase();
                switch (brandFilter) {
                    case "iphone":
                        return name.includes("iphone");
                    case "samsung":
                        return name.includes("samsung");
                    case "oppo":
                        return name.includes("oppo");
                    case "ipad":
                        return name.includes("ipad");
                    case "other":
                        return (
                            !name.includes("iphone") &&
                            !name.includes("samsung") &&
                            !name.includes("oppo") &&
                            !name.includes("ipad")
                        );
                    default:
                        return true;
                }
            });
        }

        if (priceSort === "asc") {
            result.sort((a: any, b: any) => a.price - b.price);
        }
        if (priceSort === "desc") {
            result.sort((a: any, b: any) => b.price - a.price);
        }

        return result;
    }, [allProducts, brandFilter, priceSort]);

    const paginatedProducts = useMemo(() => {
        const start = (page - 1) * limit;
        return filteredProducts.slice(start, start + limit);
    }, [filteredProducts, page]);

    const total = filteredProducts.length;
    useEffect(() => {
        setPage(1);
    }, [brandFilter, priceSort]);

    if (!isLoading && allProducts.length === 0) return null;

    return (
        <main className="bg-gradient-to-b from-gray-50 to-white py-12 lg:px-20 px-4">
            {/* Breadcrumb cho SEO */}
            <nav aria-label="Breadcrumb" className="mb-6">
                <ol className="flex items-center gap-2 text-sm text-gray-600" itemScope
                    itemType="https://schema.org/BreadcrumbList">
                    <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                        <Link href="/" itemProp="item" className="hover:text-blue-600">
                            <span itemProp="name">Trang chủ</span>
                        </Link>
                        <meta itemProp="position" content="1"/>
                    </li>
                    <li className="text-gray-400">/</li>
                    <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
                        <span itemProp="name" className="font-semibold text-gray-800">Điện thoại</span>
                        <meta itemProp="position" content="2"/>
                    </li>
                </ol>
            </nav>
            <Divider/>
            {/* Header với H1 tối ưu SEO */}
            <header className=" hidden  flex-col sm:flex-row justify-between items-center mb-10 gap-4">
                <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight drop-shadow-sm">
                    Điện Thoại / Ipad Giá Rẻ
                </h1>
            </header>

            {/* SEO Content - Mô tả ngắn */}
            <section className="mb-8  p-1 rounded-lg hidden">

                <p className="text-gray-700 leading-relaxed">
                    Khám phá bộ sưu tập <strong>điện thoại đã qua sử dụng</strong> mới nhất với giá ưu đãi.
                    Từ iPhone, Samsung Galaxy, Xiaomi đến OPPO, Vivo - đầy đủ các thương hiệu hàng đầu.
                    Giúp bạn dễ dàng sở hữu chiếc điện thoại mơ ước.
                </p>
            </section>

            {/* Loading / Error */}
            {isLoading && (
                <div className="flex justify-center items-center h-40 text-gray-500 text-lg" role="status">
                    <span>Đang tải dữ liệu...</span>
                </div>
            )}
            {isError && (
                <div className="text-center text-red-500 text-lg" role="alert">
                    Không thể tải sản phẩm
                </div>
            )}

            {/* Product Grid */}
            {!isLoading && allProducts && (
                <>
                    <section aria-label="Danh sách sản phẩm điện thoại">
                        <div className="flex flex-wrap gap-4 p-4 ">
                            <Select
                                value={brandFilter}
                                onChange={setBrandFilter}
                                className="w-full sm:w-[200px] rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-700 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 transition-all"
                                options={[
                                    { label: "Thương hiệu - Tất cả", value: "all" },
                                    { label: "iPad", value: "ipad" },
                                    { label: "iPhone", value: "iphone" },
                                    { label: "Samsung", value: "samsung" },
                                    { label: "OPPO", value: "oppo" },
                                    { label: "Thương hiệu khác", value: "other" },
                                ]}
                            />
                            <Select
                                value={priceSort}
                                onChange={setPriceSort}
                                className="w-full sm:w-[200px] rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-700 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-400 transition-all"
                                options={[
                                    { label: "Giá - Mặc định", value: "default" },
                                    { label: "Giá thấp → cao", value: "asc" },
                                    { label: "Giá cao → thấp", value: "desc" },
                                ]}
                            />
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                            {paginatedProducts.length > 0 ? (
                                paginatedProducts.map((item: any) => {
                                    const detailsMap = Object.fromEntries(
                                        (item.details || []).map((d: any) => [
                                            d.attribute_name,
                                            d.attribute_value,
                                        ])
                                    );
                                    const mainImage =
                                        item.images?.find((img: any) => img.is_main)?.url ||
                                        "/uploads/products/default.png";
                                    const p: Product = {
                                        id: item.id,
                                        name: item.name,
                                        price: item.price.toLocaleString("vi-VN") + "₫",
                                        oldPrice: item.old_price
                                            ? item.old_price.toLocaleString("vi-VN") + "₫"
                                            : undefined,
                                        discount: item.discount,
                                        image: mainImage,
                                        gift: item.gift,
                                        details: item.details,
                                    };

                                    return (
                                        <motion.article
                                            key={`product-${p.id}`}
                                            whileHover={{y: -6}}
                                            transition={{type: "spring", stiffness: 200, damping: 15}}
                                            className="group flex flex-col bg-white rounded shadow-md border border-gray-100 hover:shadow-2xl hover:border-blue-500/40 overflow-hidden transition-all duration-300"
                                            itemScope
                                            itemType="https://schema.org/Product"
                                        >
                                            <Link
                                                href={`/san-pham/${item.id}`}
                                                aria-label={`Xem chi tiết ${p.name}`}
                                            >
                                                {/* Ảnh với Alt text tối ưu */}
                                                <div className="relative bg-gray-50">
                                                    <img
                                                        src={p.image}
                                                        alt={`${p.name} - Điện thoại chính hãng giá rẻ`}
                                                        title={p.name}
                                                        className="w-full h-52 object-contain p-6 transform group-hover:scale-105 transition-transform duration-500 ease-out"
                                                        loading="lazy"
                                                        itemProp="image"
                                                    />
                                                </div>

                                                {/* Nội dung */}
                                                <div className="flex flex-col justify-between flex-1 p-4">
                                                    <h3
                                                        className="text-gray-900 font-semibold text-sm md:text-base mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200"
                                                        itemProp="name"
                                                    >
                                                        {p.name}
                                                    </h3>

                                                    {/* Giá với structured data */}
                                                    <div className="flex items-center gap-2 mb-2" itemProp="offers"
                                                         itemScope itemType="https://schema.org/Offer">
                                                        <p className="text-blue-600 font-bold text-lg" itemProp="price"
                                                           content={item.price.toString()}>
                                                            {p.price}
                                                        </p>
                                                        <meta itemProp="priceCurrency" content="VND"/>
                                                        <link itemProp="availability"
                                                              href="https://schema.org/InStock"/>
                                                    </div>

                                                    {/* Chi tiết */}
                                                    {(p.details ?? []).length > 0 && (
                                                        <ul className="text-xs text-gray-600 mb-2 space-y-1">
                                                            {p.details?.slice(0, 3).map((d, idx) => (
                                                                <li
                                                                    key={`${d.attribute_name}-${idx}`}
                                                                    className="flex items-center gap-1"
                                                                >
                                  <span>
                                    {d.attribute_name}: {d.attribute_value}
                                  </span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}

                                                    {/* Quà tặng */}
                                                    {p.gift && (
                                                        <div
                                                            className="text-xs bg-blue-50 border border-blue-100 text-blue-600 px-2 py-1 rounded-md inline-flex items-center gap-1">
                                                            <Gift size={13} aria-hidden="true"/> {p.gift}
                                                        </div>
                                                    )}
                                                </div>
                                            </Link>
                                        </motion.article>
                                    );
                                })
                            ) : (
                                <p className="text-center text-gray-500 col-span-full">
                                    Không có sản phẩm
                                </p>
                            )}
                        </div>
                    </section>

                    <Divider/>

                    {/* Pagination với aria labels */}
                    <nav aria-label="Phân trang sản phẩm" className="mt-6 flex justify-end">
                        <Pagination
                            current={page}
                            pageSize={limit}
                            total={total}
                            onChange={(newPage) => setPage(newPage)}
                            showSizeChanger={false}
                        />
                    </nav>
                </>
            )}


        </main>
    );
}