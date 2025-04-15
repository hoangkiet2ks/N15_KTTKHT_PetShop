import React from "react";
import "../../css/news/NewsEvent1.css";
import eventImage from "../../assets/img/news/pate_promo.png";
import eventImage2 from "../../assets/img/news/pate_promo2.png";

function NewsEvent4() {
    return (
        <div className="background-container">
            <div className="card text-center">
                <h1 className="event-title" style={{color:"orange", fontSize:40}}>🎉 BẬT NẮP PATE - TRÚNG QUÀ THÍCH MÊ 🎁</h1>
                <img src={eventImage} alt="Bật Nắp Pate" className="rounded-lg mx-auto mb-4" />
            </div>

            <div className="news-event-list">
                <h2 className="text-red-500 font-bold">📅 Thời gian:</h2>
                <p>Từ nay đến hết 31/01/2025</p>
                <h2 className="text-red-500 font-bold mt-4">📍 Địa điểm đổi quà:</h2>
                <p>Hệ thống cửa hàng Paddy tại Tp.HCM</p>
            </div>

            <div className="news-event-list">
                <h2 className="text-xl font-bold text-yellow-500">🏆 Danh sách giải thưởng</h2>
                <p><strong>Tổng giá trị giải thưởng lên đến 1 tỷ đồng:</strong></p>
                <ul className="prize-list">
                    <li>🎯 <strong>01 Giải đặc biệt:</strong> Iphone 16 trị giá 25.000.000 đồng</li>
                    <li>🏅 <strong>10 Giải nhất:</strong> Mỗi giải 01 chỉ vàng SJC (tổng trị giá 80.000.000 đồng)</li>
                    <li>🎁 <strong>18.000 Giải khuyến khích:</strong> Mỗi giải 01 lon Pate 380g</li>
                </ul>
            </div>

            <div className="news-event-list">
            <img src={eventImage2} alt="Bật Nắp Pate" className="rounded-lg mx-auto mb-4" />
                <h2 className="text-xl font-bold text-green-500">📜 Cách tham gia</h2>
                <ul className="steps-list">
                    <li>🛍️ Ghé cửa hàng, website hoặc sàn thương mại Paddy Pet Shop</li>
                    <li>🍽️ Chọn sản phẩm Pate King’s Pet 380g</li>
                    <li>🎊 Khui hộp và đổi thưởng ngay tại cửa hàng Paddy</li>
                </ul>
                <p className="note">⚠️ Paddy hỗ trợ thu đổi nắp trúng thưởng mà không cần hóa đơn mua hàng.</p>
            </div>

            <div className="news-event-list">
                <h2 className="text-lg font-bold text-blue-500">📌 Thông tin sản phẩm</h2>
                <p><strong>🛡️ Đạt chuẩn an toàn thực phẩm:</strong> Mực in an toàn, không ảnh hưởng sức khỏe thú cưng.</p>
                <p>💰 <strong>Ưu đãi:</strong> Giảm giá 5% khi mua trực tiếp tại Paddy.</p>
            </div>

            <div className=" text-center mt-4">
                <a href="https://www.facebook.com/PaddyPetShop" className="button">Tham gia ngay!</a>
            </div>
        </div>
    );
}

export default NewsEvent4;
