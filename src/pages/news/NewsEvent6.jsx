import React, { useEffect } from "react";
import "../../css/news/NewsEvent6.css";
import opening from "../../assets/img/news/opening.png";

const NewsEvent6 = () => {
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
            balloon.style.animationDuration = `${4 + Math.random() * 4}s`;
            container.appendChild(balloon);

            setTimeout(() => {
                balloon.remove();
            }, 8000);
        }
    };

    return (
        <div className="background-container">
            <div className="balloon-container"></div>

            <div className="card-container">
                <div className="news-event-list">
                    <h2 style={{ color: "red" }}>🎉 KHAI TRƯƠNG CHI NHÁNH 3 - BOSS ĐẾN LÀ CÓ QUÀ! 🐾</h2>
                    <p>🎊 Mời các Sen và Boss cùng đến khám phá chi nhánh mới của Paddy với nhiều ưu đãi hấp dẫn! 🎊</p>
                    <img src={opening} alt="Paddy Pet Weekend" className="rounded-lg mx-auto mb-4" />


                </div>

                <div className="news-event-list">
                    <h3>📅 Thời gian & Địa điểm</h3>
                    <p>🕘 9h00 - 22h00, 24-25/08/2024</p>
                    <p>📍 Paddy Pet Shop - 91B Trần Não, Thủ Đức</p>
                </div>

                <div className="news-event-list">
                    <h3>🩺 Miễn phí chăm sóc sức khỏe cho Boss</h3>
                    <p>🎁 Miễn phí tẩy giun, chích ngừa dại (100 ca đầu tiên)</p>
                    <p>🐾 Giảm 50% triệt sản (10 khách đầu tiên)</p>
                    <p>🛁 SPA 5 bước miễn phí</p>
                </div>

                <div className="news-event-list">
                    <h3>⚖️ “Boss bao nhiêu kí, giảm bấy nhiêu %”</h3>
                    <p>🐶 Boss nặng 5kg, giảm ngay 5%!</p>
                    <p>🎯 Giảm tối đa 150K/ hóa đơn</p>
                </div>

                <div className="news-event-list">
                    <h3>🎁 Rút thăm trúng thưởng 100%</h3>
                    <p>🛍️ Hóa đơn từ 199K được rút thăm ngay</p>
                </div>

                <div className="news-event-list">
                    <h3>📸 Check-in nhận quà</h3>
                    <p>📲 Quét QR, đánh giá 5 sao & nhận quà</p>
                </div>

                <div className="news-event-list">
                    <h3>🔥 Ưu đãi hấp dẫn khác</h3>
                    <p>🆕 Giảm đến 15% cho khách hàng mới</p>
                    <p>🎁 Quà tặng trị giá 199K cho 50 khách đầu tiên</p>
                    <p>💰 Giảm giá lên đến 50% nhiều sản phẩm</p>
                </div>

                <div className="news-event-list">
                    <p>📞 Mọi thắc mắc vui lòng liên hệ Hotline 0867677891 hoặc Fanpage Paddy để được hỗ trợ nhé! 💬</p>

                </div>
            </div>

        </div>
    );
};

export default NewsEvent6;