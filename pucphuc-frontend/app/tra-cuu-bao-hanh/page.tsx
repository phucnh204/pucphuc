"use client";

import { useState } from "react";
import { Input, Button, Card, Divider, Spin } from "antd";
import { ShieldCheck, Search } from "lucide-react";
import axiosInstance from "@/app/libs/axiosConfig";
import { notify } from "@/app/libs/notify";

export default function TraCuuBaoHanh() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!value) {
      notify("warning", "Vui lòng nhập số điện thoại mua hàng!");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await axiosInstance.get("/customer-care/lookup/all", {
        params: { value },
      });

      if (!res.data.results || res.data.results.length === 0) {
        setResult("notfound");
        notify("info", "Không tìm thấy thông tin sản phẩm.");
      } else {
        setResult(res.data.results);
        notify("success", "Tra cứu thành công!");
      }
    } catch (error: any) {
      if (error.response?.status === 404) {
        setResult("notfound");
        notify("info", "Không tìm thấy thông tin sản phẩm.");
      } else {
        notify("error", "Có lỗi xảy ra khi tra cứu. Vui lòng thử lại!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      {/* Header */}
      <div className="w-full bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl shadow-md border border-blue-200 py-8 px-6 text-center max-w-4xl mb-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <ShieldCheck className="w-16 h-16 text-blue-600" />
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-blue-700">
              TRA CỨU THÔNG TIN & BẢO HÀNH
            </h1>
            <p className="text-gray-600 mt-2">
              Kiểm tra tình trạng bảo hành và thông tin sản phẩm chỉ trong vài
              giây.
            </p>
          </div>
        </div>
      </div>

      {/* Search Form */}
      <Card className="w-full max-w-3xl shadow-md border border-gray-200">
        <Spin spinning={loading}>
          <p className="text-gray-700 mb-3 text-center">
            Nhập <strong>số IMEI/SERI/số điện thoại</strong> để tra cứu
          </p>
          <div className="flex gap-2 flex-col md:flex-row">
            <Input
              placeholder="Nhập số điện thoại..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              size="large"
            />
            <Button
              type="primary"
              size="large"
              icon={<Search className="w-4 h-4" />}
              loading={loading}
              onClick={handleSearch}
            >
              Tra cứu
            </Button>
          </div>
        </Spin>
      </Card>

      {/* Results */}
      <div className="mt-6 w-full max-w-3xl">
        {result === "notfound" && (
          <Card className="border-red-300 bg-red-50">
            <p className="text-red-600 text-center font-medium">
              ❌ Không tìm thấy thông tin sản phẩm. Vui lòng kiểm tra lại.
            </p>
          </Card>
        )}

        {Array.isArray(result) && result.length > 0 && (
          <div className="flex flex-col gap-6">
            {result.map((item: any, index: number) => {
              const isValid = item.warrantyStatus?.includes("Còn hạn");

              return (
                <Card
                  key={index}
                  className={`rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border ${
                    isValid
                      ? "border-green-300 bg-green-50"
                      : "border-red-300 bg-red-50"
                  }`}
                >
                  {/* HEADER */}
                  <div
                    className={`px-5 py-4 border-b flex justify-between ${
                      isValid ? "border-green-200" : "border-red-200"
                    }`}
                  >
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                        {item.product}
                      </h2>
                    </div>
                    <span
                      className={`text-sm px-3 py-1 rounded-full ${
                        isValid
                          ? "bg-green-100 text-green-700 border border-green-300"
                          : "bg-red-100 text-red-700 border border-red-300"
                      }`}
                    >
                      {item.warrantyStatus}
                    </span>
                  </div>

                  {/* INFO SECTION */}
                  <div className="px-5 py-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold w-25">Ngày mua:</span>
                      <span className="text-gray-900">
                        {new Date(item.purchaseDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold w-25">Cửa hàng:</span>
                      <span className="text-gray-900">Cầm đồ Nhựt Tân</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {" "}
                      {item.imei && (
                        <div className="flex items-center gap-2">
                          <span className="font-semibold w-25">IMEI:</span>{" "}
                           <span className="text-gray-900">{item.imei}</span>
                        </div>
                      )}
                    </div>
                    {/* Hiển thị IMEI & Serial ở đây */}

                    <div className="flex items-center gap-2">
                      {" "}
                      {item.serial_number && (
                        <div className="flex items-center gap-2">
                          <span className="font-semibold w-25">S/N:</span>{" "}
                          <span className="text-gray-900">{item.serial_number}</span>
                        </div>
                      )}
                    </div>

                    
                  </div>

                  {/* PRODUCT DETAILS */}
                  {item.details?.length > 0 && (
                    <>
                      <Divider />
                      <div className="px-5 pt-4 bg-white">
                        <h3 className="font-bold text-gray-900 text-lg mb-3">
                          Chi tiết sản phẩm
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2">
                          {item.details.map((d: any) => (
                            <div
                              key={d.id}
                              className="p-2 rounded shadow transition-all duration-200 "
                            >
                              <p className="font-semibold text-gray-900 text-base text-center">
                                {d.attribute_name} :
                                <span className="text-gray-600 font-normal ml-2">
                                  {d.attribute_value}
                                </span>
                              </p>

                              <div className="space-y-2 text-sm">
                                {d.imei && (
                                  <p className="flex items-center gap-2 px-2 py-1 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 font-medium">
                                    IMEI: {d.imei}
                                  </p>
                                )}

                                {d.serial_number && (
                                  <p className="flex items-center gap-2 px-2 py-1 bg-purple-50 border border-purple-200 rounded-lg text-purple-700 font-medium">
                                    S/N: {d.serial_number}
                                  </p>
                                )}

                                {d.is_warranty && (
                                  <p className="flex items-center gap-2 px-2 py-1 bg-green-50 border border-green-200 rounded-lg text-green-700 font-semibold">
                                    Đang bảo hành
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer & Policy */}
      <div className="mt-10 max-w-3xl text-gray-700 leading-relaxed">
        <h3 className="text-xl font-semibold mb-3 text-blue-600 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5" /> Chính sách bảo hành
        </h3>
        <p>
          Sản phẩm chính hãng được bảo hành theo quy định nhà sản xuất. Mang sản
          phẩm và hóa đơn đến trung tâm bảo hành gần nhất để được hỗ trợ.
        </p>
        <p className="mt-2">
          Liên hệ tổng đài hỗ trợ{" "}
          <span className="text-blue-600 font-semibold">0919636399</span>.
        </p>
      </div>
    </div>
  );
}
