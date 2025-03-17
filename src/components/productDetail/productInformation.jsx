import { useState } from "react";
import { useParams } from "react-router-dom";
import { useProducts } from "../../Context/PreviewCartContext/ProductProvider";
import { Container, Button } from "react-bootstrap";
import "../../css/productDetail/productInformation.css";

const ProductInformation = () => {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL
  const { products } = useProducts(); // Lấy danh sách sản phẩm từ context
  const product = products.find((item) => item.id.toString() === id); // Tìm sản phẩm theo ID

  if (!product) {
    return <h2 className="text-center mt-5">Sản phẩm không tồn tại!</h2>;
  }

  const [selectedSize, setSelectedSize] = useState(product.size[0].label);
  const [quantity, setQuantity] = useState(1);

  const selectedIndex = product.size.findIndex(
    (size) => size.label === selectedSize
  );

  // Tính giá sau giảm
  const pricePerUnit =
    product.price[selectedIndex] * (1 - product.discountPercentage / 100);
  const totalPrice = quantity * pricePerUnit;

  return (
    <Container className="product_information_container">
      <div className="breadcrumb">
        <ul>
          <li>
            <a href="/">Trang chủ</a>
          </li>
          <li> &gt; </li>
          <li>{product.productName}</li>
        </ul>
      </div>

      <h5 style={{ color: "#052D9D", fontWeight: "bold" }}>
        {product.productName}
      </h5>
      <p>
        <b>Thương hiệu:</b> {product.brandName}
      </p>

      <div className="price">
        <ul>
          <li className="old-price">
            {product.price[selectedIndex].toLocaleString()}đ
          </li>
          <li>|</li>
          <li className="new-price">{pricePerUnit.toLocaleString()}đ</li>
        </ul>
      </div>

      <div className="size">
        <p>
          <b>Size:</b> {selectedSize}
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

      <div className="total-price">
        <p>
          <b>Tổng số tiền:</b> {totalPrice.toLocaleString()}đ
        </p>
      </div>

      <Button className="add-to-cart-btn">Thêm Vào Giỏ Hàng</Button>

      <div className="shipping-information">
        <p>
          <b>Miễn Phí Vận Chuyển</b>
        </p>
        <p>Tối đa 30K cho đơn hàng từ 500K</p>
        <p>Hoả tốc 4h trong nội thành HCM</p>
      </div>
    </Container>
  );
};

export default ProductInformation;
