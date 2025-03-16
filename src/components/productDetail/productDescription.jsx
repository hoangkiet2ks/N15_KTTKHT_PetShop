import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import "../../css/productDetail/productDescription.css";

const products = [
  {
    id: "3",
    product_name:
      "Thức Ăn Hạt Chay Cho Chó Hữu Cơ Natural Core - Gạo Lứt, Khoai Lang & Nhân Sâm",
    brand_name: "Natural Core",
    rating: 4.8,
    price: [88000, 270000, 1250000],
    discountPercentage: 10,
    images: [
      "https://paddy.vn/cdn/shop/files/thuc-an-cho-cho-con-huu-co-natural-core-puppy.png",
      "https://paddy.vn/cdn/shop/products/hat-huu-co-natural-core-puppy-vi-cuu-cho-cho-con-paddy-2.jpg",
      "https://paddy.vn/cdn/shop/products/hat-huu-co-natural-core-puppy-vi-cuu-cho-cho-con-paddy-3.jpg",
    ],
    size: [
      { label: "Túi Lẻ 400g", available: true },
      { label: "1kg", available: true },
      { label: "6kg", available: true },
    ],
    category: "Thức ăn hữu cơ",

    descriptions: [
      {
        title: "Mô tả",
        content:
          "Thức Ăn Hạt Chay Cho Chó Hữu Cơ Natural Core được chế biến từ các nguyên liệu hữu cơ ECOCERT: gạo lứt, khoai lang, nhân sâm đỏ, yến mạch, rau bina hữu cơ… Với nhiều chất dinh dưỡng tốt cho sức khỏe, ECO10 giúp đào thải độc tố, duy trì vóc dáng và bổ sung chất xơ, đạm thực vật chất lượng cao.",
      },
      {
        title: "Lợi ích",
        content: [
          "Đào thải chất bẩn và độc tố tích tụ trong cơ thể",
          "Giảm stress, tăng cường sức đề kháng",
          "Hỗ trợ tiêu hóa, tối đa khả năng hấp thu dinh dưỡng",
          "Giúp duy trì vóc dáng, đẹp da, đẹp lông",
        ],
      },
      {
        title: "Thành phần",
        content:
          "Gạo lứt hữu cơ, khoai lang hữu cơ, nhân sâm đỏ, yến mạch, cà rốt, rau bina hữu cơ, các loại ngũ cốc hữu cơ, dầu thực vật, vitamin và khoáng chất tổng hợp...",
      },
    ],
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
