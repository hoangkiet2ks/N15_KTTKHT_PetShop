import React from "react";
import "../../css/news/NewsEvent6.css";
import vongquay from "../../assets/img/news/vongquay.png";


const NewsEvent7 = () => {
    return (
        <div className="background-container">
            <div className="news-event-list" style={{paddingTop:20}}>
                <h2 style={{ color: "blue", fontSize: 40 }}>🐾 Ngày Hội Chăm Sóc Thú Cưng Paddy 20/7/2024 🎉</h2>

            </div>
            <div className="news-event-list">

                <img src={vongquay} style={{ width: "50%" }}   alt="Paddy Pet Weekend" className="rounded-lg mx-auto mb-4" />

            </div>
            <div className="news-event-list">
                <p>📅 <strong>Thời gian:</strong> 9h30 - 17h00, Thứ bảy 20/07/2024</p>
                <p>📍 <strong>Địa điểm:</strong> Paddy Pet Shop - 168 Trường Sa, P.1, Q. Bình Thạnh</p>
                <p>📝 <strong>Đăng ký miễn phí:</strong> <a href="#">Tại đây</a></p>
            </div>

            <div className="news-event-list">
                <h3>🐶 Miễn phí chăm sóc sức khỏe cho Boss 🐱</h3>
                <p>👨‍⚕️ Thăm khám & tư vấn sức khỏe từ BOSSEN:</p>
                <ul>
                    <li>🐕 Cún: Viên nhai trị ve Nomecto, sổ giun & soi nấm da</li>
                    <li>🐈 Mèo: Sổ giun & soi nấm da</li>
                </ul>
                <p>⚡ <strong>Ưu tiên khách hàng đăng ký trước!</strong></p>
            </div>

            <div className="news-event-list">
                <h3>🎡 Vòng quay may mắn 100% trúng thưởng 🎁</h3>
                <p>🎯 Quà tặng từ Ganador & Minino:</p>
                <ul>
                    <li>🍖 Combo 2 Minino mực 1.5kg</li>
                    <li>🐶 Equilibrio chó con 2kg</li>
                    <li>🥩 Ganador bò 3Kg, 1.5kg, 400g</li>
                    <li>🐟 Minino mực 1.5kg, 350g</li>
                    <li>🛁 Khăn tắm & 🐾 Dây dắt</li>
                </ul>
                <p>💰 Điều kiện: Hóa đơn từ 199.000 vnđ (Tối đa 2 lượt quay/SĐT)</p>
            </div>

            <div className="news-event-list">
                <h3>🔥 Nhiều ưu đãi hấp dẫn 🔥</h3>
                <ul>
                    <li>💸 Giảm 10% sản phẩm Ganador vị Bò & Gà</li>
                    <li>🎁 Cùng nhiều khuyến mãi hấp dẫn khác!</li>
                </ul>
            </div>
            <div className="news-event-list">
                <p>📞 Mọi thắc mắc vui lòng liên hệ <strong>Hotline 0867677891</strong> hoặc <strong>Fanpage Paddy</strong> để được hỗ trợ nhé!</p>

            </div>

        </div>
    );
};

export default NewsEvent7;