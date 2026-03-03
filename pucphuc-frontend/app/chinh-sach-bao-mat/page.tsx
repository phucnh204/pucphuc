import React from "react";
import { Shield, Lock, Eye, UserCheck, AlertCircle, FileText } from "lucide-react";

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={40} />
            <h1 className="text-4xl font-bold">Chính Sách Bảo Mật</h1>
          </div>
          <p className="text-amber-100">
            Cập nhật lần cuối: {new Date().toLocaleDateString('vi-VN')}
          </p>
        </div>
      </div>

      {/* Nội dung */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">
          
          {/* Giới thiệu */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <FileText className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">Giới thiệu</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Hệ thống Nhựt Tân cam kết bảo vệ quyền riêng tư và thông tin cá nhân của khách hàng. 
              Chính sách này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin 
              của bạn khi sử dụng dịch vụ cầm đồ tại hệ thống của chúng tôi.
            </p>
          </section>

          {/* Thu thập thông tin */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <UserCheck className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">1. Thông tin chúng tôi thu thập</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-amber-900 mb-2">1.1. Thông tin cá nhân</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Bùi Mai Nhựt Tân</li>
                  <li>093082007600</li>
                  <li>0919636399</li>
                  <li>Địa chỉ: 555, Đường 30 tháng 4, P.Hưng Lợi, Q.Ninh Kiều, TP. Cần Thơ</li>
                  
                </ul>
              </div>

              

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <h3 className="font-semibold text-amber-900 mb-2">1.2. Thông tin giao dịch</h3>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Lịch sử giao dịch bán hàng</li>
                  
                  <li>Biên lai, hợp đồng</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Mục đích sử dụng */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Eye className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">2. Mục đích sử dụng thông tin</h2>
            </div>
            <div className="space-y-3 text-gray-700">
              <p>Chúng tôi sử dụng thông tin của bạn cho các mục đích sau:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Xác minh danh tính và đánh giá khả năng giao dịch</li>
                <li>Thực hiện các giao dịch mua bán theo yêu cầu</li>
                <li>Lưu trữ hồ sơ giao dịch theo quy định pháp luật</li>
                <li>Liên hệ về tình trạng khoản vay và lịch thanh toán</li>
                <li>Giải quyết các khiếu nại và tranh chấp</li>
                <li>Cải thiện chất lượng dịch vụ</li>
                <li>Tuân thủ các yêu cầu pháp lý và quy định</li>
              </ul>
            </div>
          </section>

          {/* Bảo mật thông tin */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Lock className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">3. Bảo mật thông tin</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>Chúng tôi áp dụng các biện pháp bảo mật sau:</p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-900 mb-2">Bảo mật vật lý</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Tủ lưu trữ khóa an toàn</li>
                    <li>• Camera giám sát 24/7</li>
                    <li>• Kiểm soát truy cập nghiêm ngặt</li>
                  </ul>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-900 mb-2">Bảo mật kỹ thuật</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Mã hóa dữ liệu điện tử</li>
                    <li>• Hệ thống đăng nhập bảo mật</li>
                    <li>• Sao lưu dữ liệu định kỳ</li>
                  </ul>
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                <p className="font-semibold text-amber-900 mb-2">Đào tạo nhân viên:</p>
                <p className="text-sm">
                  Tất cả nhân viên được đào tạo về quy định bảo mật và ký cam kết bảo mật thông tin khách hàng.
                </p>
              </div>
            </div>
          </section>

          {/* Chia sẻ thông tin */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">4. Chia sẻ thông tin</h2>
            </div>
            <div className="space-y-3 text-gray-700">
              <p>Chúng tôi <strong>KHÔNG</strong> bán, cho thuê hoặc trao đổi thông tin cá nhân của bạn với bên thứ ba.</p>
              <p>Thông tin chỉ được chia sẻ trong các trường hợp:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Có sự đồng ý rõ ràng của khách hàng</li>
                <li>Theo yêu cầu của cơ quan nhà nước có thẩm quyền</li>
                <li>Bảo vệ quyền lợi hợp pháp của Nhựt Tân trong trường hợp tranh chấp</li>
                <li>Trong trường hợp khẩn cấp để bảo vệ an toàn của khách hàng hoặc công chúng</li>
              </ul>
            </div>
          </section>

          {/* Quyền của khách hàng */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <UserCheck className="text-amber-600" size={24} />
              <h2 className="text-2xl font-bold text-gray-800">5. Quyền của khách hàng</h2>
            </div>
            <div className="space-y-2 text-gray-700">
              <p>Bạn có các quyền sau đối với thông tin cá nhân:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Quyền truy cập và xem lại thông tin cá nhân</li>
                <li>Quyền yêu cầu chỉnh sửa thông tin không chính xác</li>
                <li>Quyền yêu cầu xóa thông tin (sau khi hoàn thành nghĩa vụ)</li>
                <li>Quyền từ chối cung cấp thông tin không bắt buộc</li>
                <li>Quyền khiếu nại về việc xử lý thông tin cá nhân</li>
              </ul>
            </div>
          </section>

          {/* Thời gian lưu trữ */}
          <section>
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <h2 className="text-xl font-bold text-blue-900 mb-3">6. Thời gian lưu trữ thông tin</h2>
              <p className="text-gray-700">
                Thông tin của bạn được lưu trữ trong suốt thời gian giao dịch và tối thiểu <strong>5 năm</strong> sau 
                khi kết thúc giao dịch cuối cùng, hoặc theo quy định của pháp luật về lưu trữ hồ sơ, tài liệu.
              </p>
            </div>
          </section>

          {/* Cookie */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">7. Cookie và công nghệ theo dõi</h2>
            <p className="text-gray-700">
              Website của chúng tôi có thể sử dụng cookie để cải thiện trải nghiệm người dùng. 
              Bạn có thể thiết lập trình duyệt để từ chối cookie, tuy nhiên điều này có thể ảnh hưởng 
              đến một số tính năng của website.
            </p>
          </section>

          {/* Thay đổi chính sách */}
          <section>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">8. Thay đổi chính sách</h2>
            <p className="text-gray-700">
              Chúng tôi có thể cập nhật Chính sách bảo mật này theo thời gian. Mọi thay đổi sẽ được 
              thông báo trên website và có hiệu lực ngay khi được đăng tải.
            </p>
          </section>

          {/* Liên hệ */}
          <section className="bg-gradient-to-r from-amber-100 to-orange-100 p-6 rounded-lg border-2 border-amber-300">
            <h2 className="text-2xl font-bold text-amber-900 mb-4">9. Liên hệ</h2>
            <p className="text-gray-800 mb-4">
              Nếu bạn có bất kỳ câu hỏi nào về Chính sách bảo mật này, vui lòng liên hệ:
            </p>
            <div className="space-y-2 text-gray-800">
              <p><strong>Hệ thống Cửa hàng  Nhựt Tân</strong></p>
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

export default PrivacyPolicy;