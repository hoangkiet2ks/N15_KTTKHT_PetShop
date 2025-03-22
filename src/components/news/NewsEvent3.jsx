import React from "react";
import "../../css/news/NewsEvent3.css";
import eventImage from "../../assets/img/news/paddy_pet_weekend.png";

function NewsEvent3() {
    return (
        <div className="background-container">
            <div className="card text-center">
                <h1 className="text-2xl font-bold text-orange-600" style={{ margin: 20, color: "orange" }}>
                    🎉 Sự Kiện "Paddy Pet Weekend 24/11/2024" 🐾
                </h1>
                <img src={eventImage} alt="Paddy Pet Weekend" className="rounded-lg mx-auto mb-4" />
            </div>
            <div className="news-event-list">
                <h2 className="text-lg font-semibold" style={{ color: "orange" }}>📅 Thời gian:</h2>
                <p>Chủ Nhật ngày 24/11/2024</p>
                <h2 className="text-lg font-semibold mt-4" style={{ color: "orange" }}>📍 Địa điểm:</h2>
                <p>Paddy Pet Shop - 91B Trần Não, P. An Khánh, Tp. Thủ Đức</p>
            </div>
            <div className="news-event-list">
                <h2 className="text-xl font-bold text-red-500" style={{ color: "orange" }}>1️⃣ Miễn phí xổ giun cho Boss</h2>
                <p><strong>⏰ Thời gian:</strong> 10h00 - 17h00</p>
                <p><strong>Đăng ký miễn phí:</strong> <a href="#">tại đây</a></p>
                <p>Xổ giun miễn phí từ thương hiệu chăm sóc sức khỏe thú cưng Bossen.</p>
                <p><strong>*Ưu tiên khách hàng đăng ký trước.</strong></p>
            </div>
            <div className="news-event-list">
                <h2 className="text-xl font-bold text-green-500" style={{ color: "orange" }}>2️⃣ Thử tài ném đúng trúng quà</h2>
                <p><strong>⏰ Thời gian:</strong> 9h00 - 22h00</p>
                <p>Khách hàng sẽ nhận được phiếu chơi game trúng quà khi mua sắm từ ngày 15 - 24/11/2024.</p>
                <p><strong>🎯 Thể lệ trò chơi:</strong></p>
                <ul className="list-disc ml-6 text-lg">
                    <li>🎟️ Với mỗi <strong>200K</strong> giá trị đơn hàng, khách nhận <strong>1 phiếu</strong> chơi game.</li>
                    <li>🏀 Mỗi phiếu tương đương <strong>2 lượt ném banh.</strong></li>
                    <li>🎁 <strong>Quà tặng dựa trên tổng điểm 2 lượt ném:</strong></li>
                    <ul className="list-disc ml-10 bg-yellow-100 p-2 rounded-lg border border-yellow-400">
                        <li>🥇 <strong>Từ 120 điểm trở lên:</strong> Giải nhất - <span className="text-red-500 font-bold">Combo quà 200K</span></li>
                        <li>🥈 <strong>60 đến 110 điểm:</strong> Giải nhì - <span className="text-blue-500 font-bold">Combo quà 130K</span></li>
                        <li>🥉 <strong>Dưới 60 điểm:</strong> Giải khuyến khích - <span className="text-green-500 font-bold">Combo quà 50K</span></li>
                    </ul>
                    <li className="text-red-500 font-bold">⚠️ *Lưu ý:* Số lượng quà có hạn, chương trình có thể kết thúc sớm.</li>
                </ul>

            </div>
            <div className="news-event-list">
                <h2 className="text-xl font-bold text-blue-500" style={{ color: "orange" }}>3️⃣ Ưu đãi hấp dẫn</h2>
                <ul className="list-disc ml-6">
                    <li>Giảm giá 15% các sản phẩm từ Bossen và Moochie.</li>
                    <li>Tặng áo bông cho cún khi mua hạt LuvCare từ 500g (số lượng có hạn).</li>
                </ul>
            </div>
            <div className="news-event-list">
                <p className="text-lg font-semibold">📞 Mọi thắc mắc vui lòng liên hệ:</p>
                <p>Hotline: <strong>0867677891</strong> hoặc Fanpage Paddy</p>
            </div>
            <div className="text-center mt-4">
                <a href="https://www.facebook.com/PaddyPetShop" className="button">
                    Tham gia ngay!
                </a>
            </div>
        </div>
    );
}

export default NewsEvent3;
