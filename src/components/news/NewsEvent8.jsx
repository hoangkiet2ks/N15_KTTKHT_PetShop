import React, { useEffect } from "react";
import "../../css/news/NewsEvent1.css";
import sticker1 from "../../assets/img/news/stickers1.png";
import sticker2 from "../../assets/img/news/stickers2.png";

const NewsEvent8 = () => {
    useEffect(() => {
        createBalloons();
        const interval = setInterval(createBalloons, 5000);
        return () => clearInterval(interval);
    }, []);

    const createBalloons = () => {
        const container = document.querySelector(".balloon-container");
        if (!container) return;
        for (let i = 0; i < 10; i++) {
            const balloon = document.createElement("div");
            balloon.className = "balloon";
            balloon.style.left = `${Math.random() * 100}%`;
            balloon.style.animationDuration = `${4 + Math.random() * 3}s`;
            container.appendChild(balloon);
            setTimeout(() => {
                balloon.remove();
            }, 8000);
        }
    };

    return (
        <div className="background-container">
            <div className="balloon-container"></div>
            <div className="news-event-list">
                <h2 style={{ color: "green", fontSize: 40 }}> 📅 Ngày Hội Sức Khỏe Thú Cưng Paddy</h2>
            </div>
            <div className="news-event-list">    
            <img src={sticker1} style={{ width: "50%", display: "block", margin: "0 auto" }} alt="Sticker" className="sticker sticker-left" />
            </div>
            <div className="event-details">
                <div className="news-event-list">
                    <h3 style={{color:"green"}}>📅 Thời gian:</h3>
                    <p>10h-17h ngày Thứ 7 (1/6/2024)</p>

                    <h3 style={{color:"red"}}>📍 Địa điểm:</h3>
                    <p>Paddy - 168 Trường Sa, P.1, Q. Bình Thạnh, Tp Hồ Chí Minh</p>

                    <h3 style={{color:"blue"}}>🔗 Đăng ký:</h3>
                    <p>Quét mã QR hoặc <a href="#">click vào đây</a></p>
                </div>
            </div>

            <div className="program-details">
                <div className="news-event-list">
                    <h3 style={{color:"green"}}>1️⃣ Miễn phí chăm sóc sức khỏe cho Boss</h3>
                    <p>Miễn phí thăm khám, tẩy giun, vệ sinh tai từ Samyang Animal Clinic.</p>
                    <p>*Ưu tiên khách hàng đăng ký trước, Paddy sẽ liên hệ xác nhận đặt lịch.</p>
                </div>
                <div className="news-event-list">
                    <h3 style={{color:"red"}}>🎡 Vòng quay may mắn 100% trúng thưởng</h3>
                    <p>Danh sách quà tặng:</p>
                    <ul>
                        <li>Súp dinh dưỡng Nutri Stick</li>
                        <li>Pate dinh dưỡng Nutri Plan</li>
                        <li>Thức ăn hạt Nutri Plan – All Stage Plus 5kg</li>
                    </ul>
                    <p>Điều kiện: Hóa đơn tối thiểu 50.000 vnđ từ Nutri Plan hoặc Samyang.</p>
                </div>
                <div className="news-event-list">
                    <h3 style={{color:"blue"}}>🎁 Quà tặng check-in vào cửa</h3>
                    <p>Đánh giá 5 sao hoặc follow TikTok để nhận quà hấp dẫn.</p>
                    <p>Cách thức: Quét mã QR - Đánh giá/Folllow - Đưa nhân viên kiểm tra - Nhận quà.</p>
                </div>
                <div className="news-event-list">
                    <h3 style={{color:"orange"}}>🔥 Nhiều quà tặng và ưu đãi hấp dẫn</h3>
                    <ul>
                        <li>Giảm giá 10% tất cả sản phẩm của Samyang (Nutri Plan, Holic, Zero Lab).</li>
                        <li>Voucher bệnh viện Samyang Animal Clinic trị giá 100.000 vnđ.</li>
                        <li>Tặng mẫu thử thức ăn hạt Gói Nutri Plan – All Stage Plus 50g.</li>
                    </ul>
                </div>
            </div>
            <div className="news-event-list">
                <p className="contact">📞 Mọi thắc mắc vui lòng liên hệ Hotline 0867677891 hoặc Fanpage Paddy.</p>
            </div>
        </div>
    );
};

export default NewsEvent8;