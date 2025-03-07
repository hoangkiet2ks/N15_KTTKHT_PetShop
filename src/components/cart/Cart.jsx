import { Link } from "react-router-dom";
import "../../css/cart/Cart.css";

const Cart = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="overlay" onClick={onClose}></div>}

      <div className={`cart ${isOpen ? "active" : ""}`}>
        <div className="cart-header">
          <h2>Giỏ hàng</h2>
          <div className="close_btn" onClick={onClose}>
            <span>&times;</span>
          </div>
        </div>

        <div className="cart-body">
          <p>Chưa có sản phẩm nào...</p>
        </div>

        <div className="cart-footer">
          <div className="total-price">
            <p>Tổng số tiền: </p>
            <p className="price-text">0đ</p>
          </div>

          <div className="cart-button-box">
            {/* <a href="#" className="cart-button" onClick={handleCheckout}>
              Thanh toán
            </a> */}
            <Link to="/checkout" className="cart-button" onClick={onClose}>
              Thanh toán
            </Link>

            <a href="#" className="cart-button">
              Xem giỏ hàng
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
