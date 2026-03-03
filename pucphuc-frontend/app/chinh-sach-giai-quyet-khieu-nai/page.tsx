
"use client";
import React from "react";
import Link from "next/link";

export default function ComplaintPolicyPage() {
  return (
    <main className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-6">
        <header className="mb-8">
          <h1 className="text-3xl font-semibold text-amber-700">
            Chính sách giải quyết khiếu nại
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Cập nhật: <time dateTime="2025-11-27">27 tháng 11, 2025</time>
          </p>
        </header>

        <article className="prose prose-sm sm:prose lg:prose-lg">
          <p>
            Nhuttanstore luôn cam kết mang đến trải nghiệm mua sắm an tâm cho
            khách hàng. Nếu quý khách có bất kỳ phản ánh, khiếu nại liên quan
            đến sản phẩm hoặc dịch vụ, vui lòng tham khảo quy trình tiếp nhận
            và xử lý dưới đây.
          </p>

          <h2>1. Mục đích</h2>
          <ul>
            <li>
              Tiếp nhận và xử lý khiếu nại một cách minh bạch, công bằng và
              kịp thời.
            </li>
            <li>Bảo vệ quyền lợi hợp pháp của khách hàng.</li>
            <li>Đề xuất biện pháp khắc phục và cải thiện chất lượng dịch vụ.</li>
          </ul>

          <h2>2. Phạm vi áp dụng</h2>
          <p>
            Áp dụng với tất cả khách hàng, bao gồm khiếu nại về sản phẩm,
            giao nhận, thanh toán, bảo hành, và dịch vụ chăm sóc khách hàng.
          </p>

          <h2>3. Hình thức tiếp nhận khiếu nại</h2>
          <ul>
            <li>
              <strong>Qua email:</strong>{" "}
              <a href="mailto:nhuttan060681@gmail.com">
                nhuttan060681@gmail.com
              </a>
            </li>
            <li>
              <strong>Qua form:</strong> Truy cập <Link href="/lien-he">Trang Liên hệ</Link>.
            </li>
            <li>
              <strong>Qua điện thoại:</strong>{" "}
              <a href="tel:+840919636399">0919 6363 99</a> (08:00–20:00).
            </li>
            <li>
              <strong>Tại cửa hàng:</strong> Mang hóa đơn & sản phẩm đến cửa hàng
              chính thức của Nhuttanstore.
            </li>
          </ul>

          

          <h2>4. Thời gian phản hồi</h2>
          <p>
            Xác nhận tiếp nhận: trong vòng <strong>24 giờ</strong> (ngày làm
            việc). Thời gian xử lý: <strong>3–7 ngày làm việc</strong> tuỳ
            mức độ và cần thu thập chứng cứ.
          </p>

          <h2>5. Quy trình xử lý</h2>
          <ol>
            <li>Tiếp nhận và cấp mã theo dõi khiếu nại.</li>
            <li>Kiểm tra, thu thập chứng từ, xác minh.</li>
            <li>Phối hợp với đối tác (nếu cần) để làm rõ nguyên nhân.</li>
            <li>Đề xuất phương án (đổi hàng / hoàn tiền / bảo hành) và thông báo khách.</li>
            <li>Hoàn tất và đóng mã khiếu nại; khách có thể yêu cầu xem xét lại nếu chưa hài lòng.</li>
          </ol>

          <h2>6. Trường hợp từ chối xử lý</h2>
          <p>
            Khiếu nại có thể bị từ chối nếu hết hạn bảo hành, sản phẩm hỏng
            do sử dụng sai, hoặc thiếu bằng chứng hợp lệ.
          </p>

          <h2>7. Khiếu nại chưa được giải quyết</h2>
          <p>
            Nếu không đồng ý với kết quả, khách hàng có thể yêu cầu xem xét
            lại hoặc liên hệ cơ quan bảo vệ quyền lợi người tiêu dùng theo quy
            định pháp luật.
          </p>

          <h2>8. Cam kết bảo mật</h2>
          <p>
            Thông tin khách hàng cung cấp để xử lý khiếu nại được bảo mật theo{" "}
            <Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link>.
          </p>

          <h2>10. Liên hệ</h2>
          <p>
            Email: <a href="mailto:support@nhuttanstore.com">nhuttan060681.com</a>
            <br />
            Hotline: <a href="tel:+840919636399">0919 6363 99</a>
            <br />
            Địa chỉ: 555, Đường 30 tháng 4, P.Hưng Lợi, Q.Ninh Kiều, TP. Cần Thơ
          </p>

          <hr />
          <p className="text-sm text-gray-500">
            Bản quyền © {new Date().getFullYear()} Nhuttanstore. Bảo lưu mọi quyền.
          </p>
        </article>
      </div>
    </main>
  );
}
