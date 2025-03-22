import React from "react";
import "../../css/news/NewsEvent1.css";
import eventImage from "../../assets/img/news/natural_core_event.png";
import bingobingo from "../../assets/img/news/bingo.png";


function NewsEvent5() {
    return (
        <div className="background-container">
            <div className="news-event-list text-center">
                <h1 className="text-2xl font-bold text-green-600 my-4">✈️ Chiến Dịch “Cất Cánh” Cùng Bé Cưng 🐶🐱</h1>
                <img src={eventImage} alt="Natural Core Event" className="rounded-lg mx-auto mb-4" />
            </div>
            <div className="news-event-list">
                <h2 className="text-lg font-semibold text-green-500">📅 Thời gian:</h2>
                <p>23/10/2024 - 26/10/2024</p>
                <h2 className="text-lg font-semibold text-green-500 mt-4">📍 Địa điểm:</h2>
                <p>Paddy Pet Shop - 91B Trần Não, P. An Khánh, Tp. Thủ Đức</p>
            </div>
            <div className="news-event-list">
                <h2 className="text-xl font-bold text-red-500">🎟️ Thể lệ chương trình “Săn Natural Core – Rinh vé vàng – Đi Hàn Quốc”</h2>
                <ul className="list-disc ml-6">
                    <li>Mua hạt Natural Core C1 Bene Kitten hoặc Natural Core C3 Bene 3012 Multi-Protein tại Paddy Pet Shop.</li>
                    <li>Tìm vé vàng trong các gói hạt nhỏ để có cơ hội du lịch Hàn Quốc 4 ngày 3 đêm.</li>
                    <li>Liên hệ Fanpage Natural Core hoặc tổng đài 028 38 327 328 (Nhấn phím 201) để nhận thưởng.</li>
                </ul>
            </div>
            <div className="news-event-list">
                <h2 className="text-xl font-bold text-blue-500">🎉 Hoạt động đặc sắc trong sự kiện:</h2>
                <ul className="list-disc ml-6">
                    <li>Giảm giá 10% tất cả sản phẩm Natural Core.</li>
                    <li>Check-in nhận quà hấp dẫn.</li>
                    <li>Gamezone với nhiều trò chơi thú vị.</li>
                    <li>Mua sắm nhận quà từ Natural Core Vietnam.</li>
                </ul>
            </div>
            <div className="news-event-list">
                <h2 >🎁 Lucky Draw – Quay số trúng thưởng:</h2>
                <ul className="list-disc ml-6">
                    <li>03 giải cho cún yêu: Gói Natural Core Bene M50 10kg.</li>
                    <li>03 giải cho mèo cưng: Gói Natural Core Bene 3012 10kg.</li>
                    <img src={bingobingo} alt="Natural Core Event" className="rounded-lg mx-auto mb-4" />

                </ul>
            </div>
            <div className=" text-center mt-4">
                <p className="text-lg font-semibold">📞 Mọi thắc mắc vui lòng liên hệ:</p>
                <p>Hotline: <strong>0867677891</strong> hoặc Fanpage Paddy</p>
            </div>
        </div>
    );
}

export default NewsEvent5;
