import React from "react";

function NewsEvent1() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold text-center text-orange-600 mb-4">
        PADDY LÊN 4 - RỘN RÀNG QUÀ TẶNG 🎉
      </h1>

      <p className="text-gray-700 text-center">
        Sự kiện được các Sen mong chờ nhất năm chính thức khởi động rồi đây! Để tri ân những khách hàng đã và đang ủng hộ Paddy, 
        <strong> "Paddy Lên 4 - Rộn Ràng Quà Tặng" </strong> hứa hẹn sẽ mang đến hàng loạt phần quà hấp dẫn.
      </p>

      <div className="mt-6">
        <h2 className="text-lg font-semibold">📅 Thời gian:</h2>
        <p className="text-gray-600">Thứ bảy, chủ nhật ngày 18-19/01/2025</p>

        <h2 className="text-lg font-semibold mt-4">📍 Địa điểm:</h2>
        <p className="text-gray-600">Paddy Pet Shop - 168 Trường Sa, Phường 1, Q. Bình Thạnh, Tp Hồ Chí Minh</p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-bold text-orange-500">1️⃣ Miễn phí chăm sóc sức khỏe cho Boss</h2>
        <p><strong>⏰ Thời gian:</strong> 10h - 17h Thứ bảy 18/01</p>
        <ul className="list-disc ml-6">
          <li>Miễn phí chích ngừa dại</li>
          <li>Miễn phí xổ giun</li>
          <li>Miễn phí thăm khám và tư vấn sức khỏe</li>
          <li>Miễn phí tắm khô cơ bản & vệ sinh tai (Tropiclean)</li>
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-bold text-orange-500">2️⃣ Rút thăm trúng thưởng 100%</h2>
        <p><strong>⏰ Thời gian:</strong> 9h - 22h ngày 18-19/01</p>
        <p>Khách hàng sẽ nhận được phiếu rút thăm khi mua sắm tại Paddy từ ngày 06 - 19/01/2025.</p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-bold text-orange-500">3️⃣ Ưu đãi hấp dẫn khác</h2>
        <p><strong>⏰ Thời gian:</strong> 9h - 22h ngày 18-19/01</p>
        <ul className="list-disc ml-6">
          <li>Combo quà 249K cho 40 khách đầu tiên</li>
          <li>Combo quà trị giá 1 triệu cho 4 đơn hàng cao nhất</li>
          <li>Giảm giá lên đến 40% và mua 1 tặng 1 nhiều sản phẩm</li>
        </ul>
      </div>

      <div className="mt-6 text-center">
        <p className="text-lg font-semibold">📞 Mọi thắc mắc vui lòng liên hệ:</p>
        <p>Hotline: <strong>0867677891</strong> hoặc Fanpage Paddy</p>
      </div>
    </div>
  );
}

export default NewsEvent1;
