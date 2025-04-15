import React, { useEffect } from "react";
import "../../css/news/NewsEvent2.css";
import eventImage from "../../assets/img/news/paddy_xmas_pawty.png";
import santaImage from "../../assets/img/news/santa.png";
import treeImage from "../../assets/img/news/christmas_tree.png";
import reindeerImage from "../../assets/img/news/reindeer.png";

function NewsEvent2() {
    useEffect(() => {
        const snowContainer = document.querySelector(".snow-container");
        if (!snowContainer) return; // Kiểm tra nếu snowContainer tồn tại
    
        for (let i = 0; i < 50; i++) {
            let snowflake = document.createElement("div");
            snowflake.className = "snowflake";
            snowflake.style.left = `${Math.random() * 100}%`;
            snowflake.style.animationDuration = `${2 + Math.random() * 3}s`;
            snowflake.style.opacity = Math.random();
            snowflake.style.animationDelay = `${Math.random() * 3}s`; 
            snowContainer.appendChild(snowflake);
        }
    }, []);
    

    return (
        <div className="background-container">
             <div className="card text-center">
                {/* Cây thông Noel và ông già Noel */}
                <div className="christmas-decorations">
                    <img src={treeImage} alt="Christmas Tree" className="tree" />
                    <img src={santaImage} alt="Santa Claus" className="santa" />
                    <img src={reindeerImage} alt="Reindeer" className="reindeer" />
                </div>
            </div>
            <div className="snow-container">
                <br />
            </div>
            <div className="card text-center">
           
                <h1 className="text-2xl font-bold text-red-600" style={{margin:20,color:"red"}}>🎄 PADDY XMAS PAWTY 21/12 - MERRY CHRISTMAS 🎁</h1>
                <img src={eventImage} alt="Paddy Xmas Pawty" className="rounded-lg mx-auto mb-4" />
            </div>
            <div className="news-event-list">
                <h2 className="text-lg font-semibold" style={{color:"red"}}>📅 Thời gian:</h2>
                <p>Thứ bảy ngày 21/12/2024</p>
                <h2 className="text-lg font-semibold mt-4" style={{color:"red"}}>📍 Địa điểm:</h2>
                <p>Paddy Pet Shop - 168 Trường Sa, Phường 1, Q. Bình Thạnh, Tp Hồ Chí Minh</p>
            </div>
            <div className="news-event-list">
                <h2 className="text-xl font-bold text-green-500" style={{color:"red"}}>1️⃣ Miễn phí chăm sóc sức khỏe cho Boss</h2>
                <p><strong>⏰ Thời gian:</strong> 10h00 - 17h00</p>
                <ul className="list-disc ml-6">
                    <li>Miễn phí tắm khô cơ bản</li>
                    <li>Miễn phí vệ sinh chân</li>
                    <li>Miễn phí chích ngừa dại</li>
                    <li>Miễn phí xổ giun và tư vấn sức khỏe</li>
                </ul>
            </div>
            <div className="news-event-list">
                <h2 className="text-xl font-bold text-red-500" style={{color:"red"}}>2️⃣ Vòng quay may mắn - 100% trúng thưởng</h2>
                <p><strong>⏰ Thời gian:</strong> 9h00 - 22h00</p>
                <p>Nhận phiếu quay trúng thưởng khi mua hàng từ 09 - 21/12/2024.</p>
            </div>
            <div className="news-event-list">
                
                <h2 className="text-xl font-bold text-blue-500" style={{color:"red"}}>3️⃣ Ưu đãi hấp dẫn</h2>
                <ul className="list-disc ml-6">
                    <li>Giảm giá 15% các sản phẩm Nutri Plan và Hana Pet</li>
                    <li>Mua 1 tặng 1 nhiều sản phẩm</li>
                    <li>Quà tặng cho khách check-in và follow social media</li>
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

export default NewsEvent2;