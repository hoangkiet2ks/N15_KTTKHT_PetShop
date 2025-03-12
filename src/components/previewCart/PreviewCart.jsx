import { Link } from "react-router-dom";
import "../../css/previewCart/PreviewCart.css";
import PreviewCartItem from "./PreviewCartItem";
import product1 from "../../assets/img/products/product1.webp";
import product2 from "../../assets/img/products/product2.webp";
import { useCart } from "../../store/hooks";

const PreviewCart = ({ isOpen, onClose }) => {
  // // Dữ liệu fake
  // const items = [
  //   {
  //     id: 1,
  //     name: "Thức ăn cho Mèo Con Royal Canin Kitten 36",
  //     image: product1,
  //     variant: "400g",
  //     price: 120000,
  //     quantity: 1,
  //   },
  //   {
  //     id: 2,
  //     name: "Thức ăn cho Chó Con Pedigree",
  //     image: product2,
  //     variant: "1kg",
  //     price: 180000,
  //     quantity: 2,
  //   },
  // ];

  const [cart] = useCart(); // Lấy danh sách sản phẩm từ giỏ hàng
  console.log("Cart", cart); // Kiểm tra giá trị của cart

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <>
      {isOpen && <div className="overlay" onClick={onClose}></div>}

      <div className={`preview-cart ${isOpen ? "active" : ""}`}>
        <div className="preview-cart-header">
          <h2>Giỏ hàng</h2>
          <div className="close_btn" onClick={onClose}>
            <span>&times;</span>
          </div>
        </div>

        <div className="preview-cart-body">
          {cart.length === 0 ? (
            <p className="empty-cart-text">Chưa có sản phẩm nào...</p>
          ) : (
            <ul className="preview-cart-list">
              {cart.map((item) => (
                <PreviewCartItem key={item.id} item={item} />
              ))}
            </ul>
          )}
        </div>

        <div className="preview-cart-footer">
          <div className="total-price">
            <p>Tổng số tiền:</p>
            {/* <p className="price-text">{totalPrice.toLocaleString()}đ</p> */}
          </div>

          <div className="preview-cart-button-box">
            <Link to="/checkout" className="preview-cart-button" onClick={onClose}>
              Thanh toán
            </Link>
            <Link to="/cart" className="preview-cart-button">
              Xem giỏ hàng
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default PreviewCart;
