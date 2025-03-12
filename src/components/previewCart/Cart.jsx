import { Link } from "react-router-dom";
import "../../css/previewCart/Cart.css";
import product1 from "../../assets/img/products/product1.webp";
import product2 from "../../assets/img/products/product2.webp";

const Cart = () => {
  // Dữ liệu giả lập
  const items = [
    {
      id: 1,
      name: "Thức ăn cho Mèo Con Royal Canin Kitten 36",
      image: product1,
      variant: "400g",
      price: 120000,
      quantity: 1,
    },
    {
      id: 2,
      name: "Thức ăn cho Chó Con Pedigree",
      image: product2,
      variant: "1kg",
      price: 180000,
      quantity: 2,
    },
  ];

  const totalPrice = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Giỏ hàng của bạn</h2>
      
      <div className="cart-layout">
        {/* Danh sách sản phẩm */}
        <div className="cart-items-box">
          <div className="cart-items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-variant">{item.variant}</p>
                  <p className="cart-item-price">{item.price.toLocaleString()}₫</p>
                  <div className="quantity-control">
                    <button>-</button>
                    <span>{item.quantity}</span>
                    <button>+</button>
                  </div>
                </div>
                <button className="remove-item">&times;</button>
              </div>
            ))}
          </div>
        </div>

        {/* Tổng tiền và thanh toán */}
        <div className="cart-summary-box">
          <div className="cart-summary">
            <p className="summary-title">Tổng số tiền:</p>
            <p className="summary-total">{totalPrice.toLocaleString()}₫</p>
            <input type="text" className="discount-code" placeholder="Nhập mã khuyến mãi" />
            <button className="apply-discount">Áp dụng</button>
            <Link to="/checkout" className="checkout-button">Đi đến Thanh toán</Link>
            <Link to="/" className="continue-shopping">Tiếp tục mua sắm</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
