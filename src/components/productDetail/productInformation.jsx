import React, { useState } from "react";
import { Container } from "react-bootstrap";
import "../../css/productDetail/productInformation.css";

const products = [
  {
    id: "1",
    product_name:
      "Thức Ăn Hạt Chay Cho Chó Hữu Cơ Natural Core - Gạo Lứt, Khoai Lang & Nhân Sâm",
    brand_name: "Natural Core",
    rating: 4.8,
    price: [88000, 270000, 1250000], // Giá gốc
    discountPercentage: 10, // Giảm giá 10%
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
  },
];

const ProductInformation = () => {
  const product = products[0];
  const [selectedSize, setSelectedSize] = useState(product.size[0].label);
  const [quantity, setQuantity] = useState(1);

  const selectedIndex = product.size.findIndex(
    (size) => size.label === selectedSize
  );

  // Tính toán giá giảm
  const pricePerUnit =
    product.price[selectedIndex] * (1 - product.discountPercentage / 100);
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
            {product.price[selectedIndex].toLocaleString()}đ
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
          disabled={quantity === 1}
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
