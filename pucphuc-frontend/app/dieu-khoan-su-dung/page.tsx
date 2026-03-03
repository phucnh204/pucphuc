import React from "react";
import { FileText, AlertTriangle, CheckCircle, XCircle, Scale, ClipboardCheck } from "lucide-react";

function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <FileText size={40} />
            <h1 className="text-4xl font-bold">Điều Khoản Sử Dụng Dịch Vụ</h1>
          </div>
          <p className="text-amber-100">
            Có hiệu lực từ: {new Date().toLocaleDateString('vi-VN')}
          </p>
        </div>
      </div>

      {/* Nội dung */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          
          {/* Giới thiệu */}
          <section className="bg-amber-50 p-6 rounded-lg border border-amber-200">
            <h2 className="text-2xl font-bold text-amber-900 mb-4">Chào mừng đến với Hệ thống Nhựt Tân</h2>
            <p className="text-gray-700 leading-relaxed">
              Khi sử dụng dịch vụ cầm đồ tại Hệ thống Nhựt Tân, bạn đồng ý tuân thủ các điều khoản và 
              điều kiện được quy định dưới đây. Vui lòng đọc kỹ trước khi sử dụng dịch vụ.
            </p>
          </section>

          {/* Định nghĩa */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <ClipboardCheck className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">1. Định nghĩa</h2>
            </div>
            <div className="space-y-3 text-gray-700">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p><strong className="text-blue-900">Nhựt Tân:</strong> Hệ thống cửa hàng mua bán laptop - điện thoại - cầm đồ</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p><strong className="text-blue-900">Khách hàng:</strong> Người sử dụng dịch vụ mua bán, cầm đồ</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p><strong className="text-blue-900">Tài sản cầm cố:</strong> Tài sản được thế chấp để vay tiền</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p><strong className="text-blue-900">Phiếu cầm đồ:</strong> Giấy tờ xác nhận giao dịch</p>
                </div>
              </div>
            </div>
          </section>

          {/* Điều kiện sử dụng dịch vụ */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">2. Điều kiện sử dụng dịch vụ</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>Để sử dụng dịch vụ, khách hàng cần đáp ứng các điều kiện sau:</p>
              
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h3 className="font-semibold text-green-900 mb-3">2.1. Về khách hàng</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Đủ 18 tuổi trở lên hoặc có năng lực hành vi dân sự đầy đủ</li>
                  <li>Có CMND/CCCD/Hộ chiếu còn hiệu lực</li>
                  <li>Cung cấp thông tin liên hệ chính xác và trung thực</li>
                  <li>Có địa chỉ thường trú rõ ràng tại Việt Nam</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h3 className="font-semibold text-green-900 mb-3">2.2. Về tài sản cầm cố</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Tài sản thuộc quyền sở hữu hợp pháp của khách hàng</li>
                  <li>Có nguồn gốc xuất xứ rõ ràng, không phải hàng cấm</li>
                  <li>Tài sản còn giá trị sử dụng, không hư hỏng nặng</li>
                  <li>Được chấp nhận theo danh mục của Nhựt Tân</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Quy trình giao dịch */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Scale className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">3. Quy trình giao dịch</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-300">
                <h3 className="font-semibold text-amber-900 mb-3">Bước 1: Định giá tài sản</h3>
                <p className="text-gray-700">
                  Nhân viên Nhựt Tân sẽ kiểm tra, định giá tài sản dựa trên tình trạng thực tế, 
                  giá trị thị trường và khả năng thanh lý.
                </p>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-300">
                <h3 className="font-semibold text-amber-900 mb-3">Bước 2: Thỏa thuận điều kiện</h3>
                <ul className="text-gray-700 list-disc list-inside ml-4 space-y-1">
                  {/* <li>Số tiền cho vay (thường 70-85% giá trị định giá)</li> */}
                  <li>Lãi suất áp dụng theo quy định</li>
                  <li>Thời hạn cầm cố</li>
                  <li>Phương thức tính lãi và thanh toán</li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-300">
                <h3 className="font-semibold text-amber-900 mb-3">Bước 3: Ký kết hợp đồng</h3>
                <p className="text-gray-700">
                  Hai bên ký phiếu cầm đồ/hợp đồng cầm cố. Khách hàng nhận tiền và phiếu cầm đồ gốc.
                </p>
              </div>

              <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-300">
                <h3 className="font-semibold text-amber-900 mb-3">Bước 4: Cất giữ tài sản</h3>
                <p className="text-gray-700">
                  Tài sản được bảo quản an toàn tại Nhựt Tân trong suốt thời gian cầm cố.
                </p>
              </div>
            </div>
          </section>

          {/* Quyền và nghĩa vụ */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">4. Quyền và nghĩa vụ các bên</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Khách hàng */}
              <div>
                <h3 className="text-xl font-bold text-amber-800 mb-3">4.1. Khách hàng</h3>
                
                <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-4">
                  <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                    <CheckCircle size={18} />
                    Quyền lợi
                  </h4>
                  <ul className="text-sm space-y-1 ml-6 list-disc">
                    <li>Nhận tiền vay theo thỏa thuận</li>
                    <li>Được cầm cố lại nhiều lần</li>
                    <li>Chuộc lại tài sản bất kỳ lúc nào</li>
                    <li>Gia hạn hợp đồng theo quy định</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                    <AlertTriangle size={18} />
                    Nghĩa vụ
                  </h4>
                  <ul className="text-sm space-y-1 ml-6 list-disc">
                    <li>Cung cấp thông tin trung thực</li>
                    <li>Thanh toán đầy đủ tiền gốc và lãi</li>
                    <li>Giữ gìn phiếu cầm đồ</li>
                    <li>Chịu trách nhiệm về nguồn gốc tài sản</li>
                  </ul>
                </div>
              </div>

              {/* Nhựt Tân */}
              <div>
                <h3 className="text-xl font-bold text-amber-800 mb-3">4.2. Nhựt Tân</h3>
                
                <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-4">
                  <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                    <CheckCircle size={18} />
                    Quyền lợi
                  </h4>
                  <ul className="text-sm space-y-1 ml-6 list-disc">
                    <li>Kiểm tra, định giá tài sản</li>
                    <li>Từ chối tài sản không đủ điều kiện</li>
                    <li>Xử lý tài sản khi hết hạn</li>
                    <li>Yêu cầu thanh toán đúng hạn</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h4 className="font-semibold text-red-900 mb-2 flex items-center gap-2">
                    <AlertTriangle size={18} />
                    Nghĩa vụ
                  </h4>
                  <ul className="text-sm space-y-1 ml-6 list-disc">
                    <li>Bảo quản tài sản cẩn thận</li>
                    <li>Giải thích rõ điều khoản</li>
                    <li>Trả lại tài sản khi chuộc đúng hạn</li>
                    <li>Bảo mật thông tin khách hàng</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Lãi suất và phí */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">5. Lãi suất và các khoản phí</h2>
            <div className="space-y-4 text-gray-700">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">5.1. Lãi suất</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Lãi suất được tính theo tháng, rõ ràng trên phiếu cầm đồ</li>
                  <li>Tuân thủ quy định của pháp luật về lãi suất cho vay</li>
                  <li>Lãi suất có thể thay đổi theo chính sách và sẽ được thông báo trước</li>
                </ul>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-2">5.2. Phí dịch vụ</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Phí định giá tài sản (nếu có): Miễn phí hoặc theo thỏa thuận</li>
                  <li>Phí bảo quản: Đã bao gồm trong lãi suất</li>
                  <li>Phí gia hạn: Theo quy định tại thời điểm gia hạn</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Gia hạn và thanh toán */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">6. Gia hạn và thanh toán</h2>
            <div className="space-y-4 text-gray-700">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-300">
                <h3 className="font-semibold text-amber-900 mb-2">6.1. Gia hạn hợp đồng</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Khách hàng có thể gia hạn trước hoặc khi đến hạn thanh toán</li>
                  <li>Gia hạn bằng cách thanh toán lãi kỳ hiện tại</li>
                  <li>Thời hạn gia hạn tối đa theo quy định của từng cửa hàng</li>
                </ul>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-300">
                <h3 className="font-semibold text-amber-900 mb-2">6.2. Chuộc tài sản</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Mang phiếu cầm đồ gốc đến cửa hàng</li>
                  <li>Thanh toán đầy đủ tiền gốc + lãi</li>
                  <li>Nhận lại tài sản và hủy phiếu cầm đồ</li>
                  <li>Có thể chuộc một phần hoặc toàn bộ</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Xử lý khi hết hạn */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <XCircle className="text-red-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">7. Xử lý tài sản khi hết hạn</h2>
            </div>
            <div className="bg-red-50 p-6 rounded-lg border-2 border-red-300 space-y-3 text-gray-700">
              <p className="font-semibold text-red-900">
                Khi quá thời hạn cầm cố mà khách hàng không chuộc hoặc gia hạn:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Nhựt Tân sẽ thông báo cho khách hàng về tình trạng quá hạn</li>
                <li>Sau 7 ngày thông báo mà không có phản hồi, tài sản có thể được xử lý</li>
                <li>Nhựt Tân có quyền bán tài sản để thu hồi nợ</li>
                <li>Nếu có tiền thừa sau khi trừ nợ và chi phí, sẽ hoàn trả cho khách hàng</li>
                <li>Nếu thiếu, khách hàng vẫn phải chịu trách nhiệm thanh toán phần còn lại</li>
              </ul>
            </div>
          </section>

          {/* Trường hợp đặc biệt */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Các trường hợp đặc biệt</h2>
            <div className="space-y-4">
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
                <h3 className="font-semibold text-yellow-900 mb-2">8.1. Mất phiếu cầm đồ</h3>
                <p className="text-gray-700">
                  Khách hàng cần làm đơn mất phiếu, xuất trình CMND/CCCD và các giấy tờ chứng minh. 
                  Có thể áp dụng phí làm lại phiếu.
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
                <h3 className="font-semibold text-yellow-900 mb-2">8.2. Tài sản bị hư hỏng</h3>
                <p className="text-gray-700">
                  Nhựt Tân không chịu trách nhiệm với hư hỏng do yếu tố bất khả kháng (thiên tai, hỏa hoạn...). 
                  Khách hàng nên cân nhắc mua bảo hiểm cho tài sản có giá trị cao.
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-300">
                <h3 className="font-semibold text-yellow-900 mb-2">8.3. Tranh chấp về tài sản</h3>
                <p className="text-gray-700">
                  Nếu có tranh chấp về quyền sở hữu tài sản, Nhựt Tân sẽ phối hợp với cơ quan chức năng 
                  và tạm giữ tài sản cho đến khi có quyết định của cơ quan có thẩm quyền.
                </p>
              </div>
            </div>
          </section>

          {/* Từ chối dịch vụ */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">9. Nhựt Tân từ chối dịch vụ khi</h2>
            </div>
            <div className="bg-red-50 p-6 rounded-lg border-2 border-red-300">
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Tài sản có dấu hiệu không hợp pháp hoặc không rõ nguồn gốc</li>
                <li>Tài sản thuộc danh mục cấm cầm cố theo quy định pháp luật</li>
                <li>Khách hàng cung cấp thông tin giả mạo</li>
                <li>Khách hàng có hành vi gian lận, lừa đảo</li>
                <li>Tài sản không có giá trị hoặc không thể định giá</li>
                <li>Các trường hợp khác vi phạm pháp luật hoặc quy định của Nhựt Tân</li>
              </ul>
            </div>
          </section>

          {/* Giải quyết tranh chấp */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">10. Giải quyết tranh chấp</h2>
            <div className="space-y-3 text-gray-700">
              <p>Mọi tranh chấp phát sinh sẽ được giải quyết theo trình tự sau:</p>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li><strong>Thương lượng, hòa giải:</strong> Hai bên cùng ngồi lại để tìm phương án giải quyết</li>
                <li><strong>Qua trung gian:</strong> Có thể mời bên thứ ba trung gian hòa giải</li>
                <li><strong>Khởi kiện:</strong> Nếu không thỏa thuận được, có thể khởi kiện tại Tòa án có thẩm quyền tại TP. Cần Thơ</li>
              </ol>
            </div>
          </section>

          {/* Hiệu lực */}
          <section className="bg-gradient-to-r from-amber-100 to-orange-100 p-6 rounded-lg border-2 border-amber-300">
            <h2 className="text-2xl font-bold text-amber-900 mb-4">11. Hiệu lực điều khoản</h2>
            <p className="text-gray-800 mb-4">
              Điều khoản sử dụng này có hiệu lực kể từ khi khách hàng ký vào phiếu cầm đồ/hợp đồng 
              hoặc sử dụng dịch vụ của Nhựt Tân. Mọi thay đổi, bổ sung sẽ được thông báo công khai 
              trên website và tại cửa hàng.
            </p>
            <p className="text-gray-800">
              Bằng việc sử dụng dịch vụ, bạn xác nhận đã đọc, hiểu và đồng ý với toàn bộ điều khoản này.
            </p>
          </section>

          {/* Liên hệ */}
          <section className="bg-blue-50 p-6 rounded-lg border border-blue-200">
            <h2 className="text-xl font-bold text-blue-900 mb-3">Thông tin liên hệ</h2>
            <div className="space-y-2 text-gray-800">
              <p><strong>Hệ thống Cửa hàng Nhựt Tân</strong></p>
              <p>Hotline: <strong>0919 63 63 99</strong></p>
              <p>Email: <strong>nhuttan060681@gmail.com</strong></p>
              <p>Website: <strong>nhuttanstore.com</strong></p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default TermsOfService;