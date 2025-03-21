import { useState } from "react";
import DeliveryMethod from "./DeliveryMethod";
import PaymentMethod from "./PaymentMethod";
import OrderSummary from "./OrderSummary";
import "./Checkout.css";
import CheckoutForm from "./CheckoutForm";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";
import { useCart } from "../../Context/PreviewCartContext/CartContext";
import { Link } from "react-router-dom";

const Checkout = () => {
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const { cart, dispatch } = useCart();

  const user = JSON.parse(localStorage.getItem("loggedInUser")); // Dữ liệu người dùng đang đăng nhập
  console.log(user);

  function generateOrderID() {
    const now = new Date(); // Lấy thời gian hiện tại
    const year = now.getFullYear(); // Lấy năm (4 chữ số)
    const month = (now.getMonth() + 1).toString().padStart(2, "0"); // Lấy tháng (2 chữ số, từ 01 - 12)
    const day = now.getDate().toString().padStart(2, "0"); // Lấy ngày (2 chữ số)

    const randomNumber = Math.floor(1000 + Math.random() * 9000); // Tạo số ngẫu nhiên 4 chữ số (từ 1000 đến 9999)

    return `OD${year}${month}${day}${randomNumber}`; // Ghép thành mã đơn hàng
  }

  // Sử dụng khi lưu đơn hàng
  const handleConfirm = () => {
    const orderID = generateOrderID();

    const order = {
      orderID: orderID,
      userId: user ? user.id : null, // Gắn userId từ tài khoản đăng nhập
      items: cart,
      deliveryMethod: selectedDelivery,
      totalAmount: cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      ),
      date: new Date().toLocaleString(),
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order); // Thêm đơn hàng vào danh sách
    localStorage.setItem("orders", JSON.stringify(orders));

    Swal.fire({
      icon: "success",
      title: `Hoàn tất đơn hàng! Mã đơn: ${orderID}`,
      showConfirmButton: false,
      timer: 2000,
    });

    dispatch({ type: "DELETE_ALL" }); // Xóa giỏ hàng sau khi thanh toán
  };

  return (
    <div className="container">
      <div className="checkout-container">
        <div className="checkout-left">
          <CheckoutForm />
          <h2>Phương thức vận chuyển</h2>
          <DeliveryMethod
            selectedDelivery={selectedDelivery}
            setSelectedDelivery={setSelectedDelivery}
          />
          <h2>Thanh toán</h2>
          <PaymentMethod
            selectedPayment={selectedPayment}
            setSelectedPayment={setSelectedPayment}
          />

          <button className="checkout-button" onClick={handleConfirm}>
            Hoàn tất đơn hàng
          </button>
        </div>

        <div className="checkout-right">
          <OrderSummary selectedDelivery={selectedDelivery} />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
