import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import "../../css/productDetail/productDescription.css";

const products = [
  {
    product_name:
      "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor 27",
    brand_name: "Royal Canin",
    rating: 4,
    old_price: [124000, 499000, 920000, 2129000, 229000],
    new_price: [115000, 495000, 899000, 2129000, 215000],
    size: [
      { label: "400g", available: true },
      { label: "2kg", available: true },
      { label: "4kg", available: false },
      { label: "10kg", available: true },
      { label: "Túi Chia 1kg", available: false },
    ],
    descriptions: [
      {
        title: "Mô tả",
        content:
          "Thức ăn Royal Canin Indoor sẽ là sự lựa chọn phù hợp với bé cưng của bạn. Được thiết kế với mức độ calo vừa phải, hạt Royal Canin giúp mèo hạn chế tăng trọng lượng. Các sợi psyllium và các chất đạm dễ tiêu hóa có trong thức ăn cũng giúp loại bỏ búi lông trong bụng và giảm thiểu mùi hôi khó chịu trong hộp cát. Dạng hạt khô độc đáo còn giúp mèo giảm sự tích tụ của cao răng và mảng bám.",
      },
      {
        title: "Lợi ích",
        content: [
          "Giảm mùi hôi chất thải",
          "Quản lý cân nặng",
          "Điều chỉnh búi lông",
        ],
      },
      {
        title: "Thành phần",
        content:
          "Bột gà, ngô, gạo nấu bia, gluten ngô, lúa mì, mỡ gà, gluten lúa mì, hương vị tự nhiên, gạo lứt, chất xơ đậu, trấu, bột củ cải khô, dầu thực vật, canxi sulfat, men khô chưng cất ngũ cốc, dầu cá, chiết xuất hương thảo...",
      },
      {
        title: "Hướng dẫn sử dụng",
        content: [
          { weight: "3 kg", low: "36 g", medium: "45 g", high: "54 g" },
          { weight: "4 kg", low: "45 g", medium: "56 g", high: "67 g" },
          { weight: "5 kg", low: "52 g", medium: "65 g", high: "78 g" },
          { weight: "6 kg", low: "59 g", medium: "74 g", high: "89 g" },
          { weight: "7 kg", low: "66 g", medium: "83 g", high: "100 g" },
          { weight: "8 kg", low: "73 g", medium: "91 g", high: "109 g" },
          { weight: "9 kg", low: "79 g", medium: "99 g", high: "119 g" },
        ],
      },
    ],
    id: "1",
  },
];

const ProductDescription = () => {
  const product = products[0];
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded(!expanded);
  };

  return (
    <Container
      style={{ marginBottom: "100px" }}
      className="product_description_tab"
    >
      <h4>{product.descriptions[0].title}</h4>
      <div>
        <p style={{ textAlign: "center" }}>
          <b>{product.product_name}</b>
        </p>
        <p>
          <b>Thương hiệu:</b> {product.brand_name}
        </p>
        <p>{product.descriptions[0].content}</p>

        <div
          className={`content-container ${expanded ? "expanded" : "collapsed"}`}
        >
          {product.descriptions.map((desc, index) => (
            <div key={index}>
              <p>
                <b>{desc.title}:</b>
              </p>
              {Array.isArray(desc.content) ? (
                desc.title === "Hướng dẫn sử dụng" ? (
                  <table>
                    <thead>
                      <tr>
                        <th>Cân nặng mèo</th>
                        <th>Hoạt động thấp</th>
                        <th>Hoạt động trung bình</th>
                        <th>Hoạt động cao</th>
                      </tr>
                    </thead>
                    <tbody>
                      {desc.content.map((item, idx) => (
                        <tr key={idx}>
                          <td>{item.weight}</td>
                          <td>{item.low}</td>
                          <td>{item.medium}</td>
                          <td>{item.high}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <ul>
                    {desc.content.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )
              ) : (
                <p>{desc.content}</p>
              )}
            </div>
          ))}
          <p>
            <a href="https://paddy.vn/">Xem thêm sản phẩm tại Paddy.vn</a>
          </p>
        </div>

        <Button className="read-more-btn" onClick={handleToggle}>
          {expanded ? "Thu Gọn" : "Đọc Thêm"}
        </Button>
      </div>
    </Container>
  );
};

export default ProductDescription;
