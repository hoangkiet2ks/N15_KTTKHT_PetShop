import React from "react";
import "../../css/news/NewsEvent1.css";

function NewsEvent1() {
  return (
    <div className="background-container">
      {/* Hiệu ứng bóng bay 🎈 */}
      <div className="balloons">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="balloon"></div>
        ))}
      </div>
      <div className="news-event-list">
        <h1 className="text-2xl font-bold text-orange-600" style={{color:"orange"}}>
          PADDY LÊN 4 - RỘN RÀNG QUÀ TẶNG 🎉
        </h1>
        <p className="text-gray-700">
          Sự kiện được các Sen mong chờ nhất năm chính thức khởi động rồi đây! Để tri ân những khách hàng đã và đang ủng hộ Paddy,
          <strong> "Paddy Lên 4 - Rộn Ràng Quà Tặng" </strong> hứa hẹn sẽ mang đến hàng loạt phần quà hấp dẫn.
        </p>
      </div>
      {/* Tiêu đề */}
      <div className="news-event-list text-center">
        <img
          src="https://cdn.shopify.com/s/files/1/0624/1746/9697/files/z6212291664989_2676c26c748abc3e3ceceb5858dd0939_1024x1024.jpg?v=1736416164"
          alt="Sự kiện Paddy"
          className="rounded-lg mx-auto mb-4"
        />

      </div>

      {/* Thời gian & Địa điểm */}
      <div className="news-event-list">

        <h2 className="text-lg font-semibold" style={{color:"orange"}}>📅 Thời gian:</h2>
        <p className="text-gray-600">Thứ bảy, chủ nhật ngày 18-19/01/2025</p>

        <h2 className="text-lg font-semibold mt-4" style={{color:"orange"}}>📍 Địa điểm:</h2>
        <p className="text-gray-600">Paddy Pet Shop - 168 Trường Sa, Phường 1, Q. Bình Thạnh, Tp Hồ Chí Minh</p>
      </div>

      {/* Phần quà 1 */}
      <div className="news-event-list">

        <h2 className="text-xl font-bold text-orange-500" style={{color:"orange"}}>1️⃣ Miễn phí chăm sóc sức khỏe cho Boss</h2>
        <p><strong>⏰ Thời gian:</strong> 10h - 17h Thứ bảy 18/01</p>
        <ul className="list-disc ml-6">
          <li>Miễn phí chích ngừa dại</li>
          <li>Miễn phí xổ giun</li>
          <li>Miễn phí thăm khám và tư vấn sức khỏe</li>
          <li>Miễn phí tắm khô cơ bản & vệ sinh tai (Tropiclean)</li>
        </ul>
      </div>

      {/* Phần quà 2 */}
      <div className="news-event-list">

        <h2 className="text-xl font-bold text-orange-500" style={{color:"orange"}}>2️⃣ Rút thăm trúng thưởng 100%</h2>
        <p><strong>⏰ Thời gian:</strong> 9h - 22h ngày 18-19/01</p>
        <p>Khách hàng sẽ nhận được phiếu rút thăm khi mua sắm tại Paddy từ ngày 06 - 19/01/2025.</p>
      </div>

      {/* Phần quà 3 */}
      <div className="news-event-list">

        <h2 className="text-xl font-bold text-orange-500" style={{color:"orange"}}>3️⃣ Ưu đãi hấp dẫn khác</h2>
        <p><strong>⏰ Thời gian:</strong> 9h - 22h ngày 18-19/01</p>
        <ul className="list-disc ml-6">
          <li>Combo quà 249K cho 40 khách đầu tiên</li>
          <li>Combo quà trị giá 1 triệu cho 4 đơn hàng cao nhất</li>
          <li>Giảm giá lên đến 40% và mua 1 tặng 1 nhiều sản phẩm</li>
        </ul>
      </div>
      <div className="news-event-list">
        <img
          src="https://cdn.shopify.com/s/files/1/0624/1746/9697/files/z6212291776850_c83ac531113595a4d1472760849efa89_1024x1024.jpg?v=1736416164"
          alt="Chăm sóc thú cưng miễn phí"
          className="rounded-lg mx-auto mb-4"
        />
      </div>

      {/* Liên hệ */}
      <div className="news-event-list">

        <p className="text-lg font-semibold">📞 Mọi thắc mắc vui lòng liên hệ:</p>
        <p>Hotline: <strong>0867677891</strong> hoặc Fanpage Paddy</p>
      </div>

      {/* Button Call to Action */}
      <div className="text-center mt-4">
        <a href="https://www.facebook.com/PaddyPetShop" className="button">
          Tham gia ngay!
        </a>
      </div>
    </div>
  );
}

export default NewsEvent1;
