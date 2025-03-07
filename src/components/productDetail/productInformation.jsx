import React, { useState } from "react";
import { Container } from "react-bootstrap";
import "../../css/productDetail/productInformation.css";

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
    id: "1",
  },
];

const ProductInformation = () => {
  const product = products[0];
  const [selectedSize, setSelectedSize] = useState(product.size[0].label);
  const [quantity, setQuantity] = useState(1);

  const selectedIndex = product.size.findIndex(
    (size) => size.label === selectedSize
  );
  const pricePerUnit = product.new_price[selectedIndex] || product.new_price[0];
  const totalPrice = quantity * pricePerUnit;

  return (
    <Container>
      <div className="breadcrumb">
        <ul>
          <li>
            <a href="/">Trang chủ</a>
          </li>
          <li> &gt; </li>
          <li>{product.product_name}</li>
        </ul>
      </div>
      <div className="product-name">
        <p>{product.product_name}</p>
      </div>
      <div className="brand-name">
        <p className="brand">Thương hiệu: </p>
        <p>{product.brand_name}</p>
      </div>
      <div className="price">
        <ul>
          <li className="old-price">
            {product.old_price[selectedIndex]?.toLocaleString()}đ
          </li>
          <li>|</li>
          <li className="new-price">{pricePerUnit.toLocaleString()}đ</li>
        </ul>
      </div>

      {/* Phần chọn size */}
      <div className="size">
        <p className="size-title">
          <strong>Size:</strong> {selectedSize}
        </p>
        <div className="size-options">
          {product.size.map((size, index) => (
            <button
              key={index}
              className={`size-btn ${
                selectedSize === size.label ? "selected" : ""
              } ${!size.available ? "disabled" : ""}`}
              onClick={() => size.available && setSelectedSize(size.label)}
              disabled={!size.available}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Số lượng sản phẩm */}
      <div className="amount">
        <p>Số Lượng:</p>
        <button
          className="quantity-btn"
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
        >
          -
        </button>
        <span>{quantity}</span>
        <button
          className="quantity-btn"
          onClick={() => setQuantity(quantity + 1)}
        >
          +
        </button>
      </div>

      {/* Tổng tiền */}
      <div className="total-price">
        <p>
          <strong>Tổng số tiền:</strong> {totalPrice.toLocaleString()}đ
        </p>
      </div>

      {/* Nút thêm vào giỏ hàng */}
      <button className="add-to-cart-btn">Thêm Vào Giỏ Hàng</button>

      {/* Thông tin vận chuyển */}
      <div className="shipping-information">
        <p>
          <strong>Miễn Phí Vận Chuyển</strong>
        </p>
        <p>Tối đa 30K cho đơn hàng từ 500K</p>
        <p>Hoả tốc 4h trong nội thành HCM</p>
      </div>
    </Container>
  );
};

export default ProductInformation;
