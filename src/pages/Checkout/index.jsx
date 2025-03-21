// import { useState } from "react";
// import DeliveryMethod from "./DeliveryMethod";
// import PaymentMethod from "./PaymentMethod";
// import OrderSummary from "./OrderSummary";
// import "./Checkout.css";
// import CheckoutForm from "./CheckoutForm";
// import "bootstrap/dist/css/bootstrap.min.css";
// import Swal from "sweetalert2/dist/sweetalert2.js";
// import "sweetalert2/src/sweetalert2.scss";
// import { useCart } from "../../Context/PreviewCartContext/CartContext";

// const Checkout = () => {
//   const [selectedDelivery, setSelectedDelivery] = useState(null);
//   const [selectedPayment, setSelectedPayment] = useState(null);

//   const { cart, dispatch } = useCart();

//   const user = JSON.parse(localStorage.getItem("loggedInUser")); // Dữ liệu người dùng đang đăng nhập
//   console.log(user);

//   function generateOrderID() {
//     const now = new Date(); // Lấy thời gian hiện tại
//     const year = now.getFullYear(); // Lấy năm (4 chữ số)
//     const month = (now.getMonth() + 1).toString().padStart(2, "0"); // Lấy tháng (2 chữ số, từ 01 - 12)
//     const day = now.getDate().toString().padStart(2, "0"); // Lấy ngày (2 chữ số)

//     const randomNumber = Math.floor(1000 + Math.random() * 9000); // Tạo số ngẫu nhiên 4 chữ số (từ 1000 đến 9999)

//     return `OD${year}${month}${day}${randomNumber}`; // Ghép thành mã đơn hàng
//   }

//   // Sử dụng khi lưu đơn hàng
//   const handleConfirm = () => {
//     const orderID = generateOrderID();

//     const order = {
//       orderID: orderID,
//       userId: user ? user.id : null, // Gắn userId từ tài khoản đăng nhập
//       items: cart,
//       deliveryMethod: selectedDelivery,
//       totalAmount: cart.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//       ),
//       date: new Date().toLocaleString(),
//     };

//     let orders = JSON.parse(localStorage.getItem("orders")) || [];
//     orders.push(order); // Thêm đơn hàng vào danh sách
//     localStorage.setItem("orders", JSON.stringify(orders));

//     Swal.fire({
//       icon: "success",
//       title: `Hoàn tất đơn hàng! Mã đơn: ${orderID}`,
//       showConfirmButton: false,
//       timer: 2000,
//     });

//     dispatch({ type: "DELETE_ALL" }); // Xóa giỏ hàng sau khi thanh toán
//   };

//   return (
//     <div className="container">
//       <div className="checkout-container">
//         <div className="checkout-left">
//           <CheckoutForm />
//           <h2>Phương thức vận chuyển</h2>
//           <DeliveryMethod
//             selectedDelivery={selectedDelivery}
//             setSelectedDelivery={setSelectedDelivery}
//           />
//           <h2>Thanh toán</h2>
//           <PaymentMethod
//             selectedPayment={selectedPayment}
//             setSelectedPayment={setSelectedPayment}
//           />

//           <button className="checkout-button" onClick={handleConfirm}>
//             Hoàn tất đơn hàng
//           </button>
//         </div>

//         <div className="checkout-right">
//           <OrderSummary selectedDelivery={selectedDelivery} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Checkout;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DeliveryMethod from "./DeliveryMethod";
import PaymentMethod from "./PaymentMethod";
import OrderSummary from "./OrderSummary";
import "./Checkout.css";
import CheckoutForm from "./CheckoutForm";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";
import { useCart } from "../../Context/PreviewCartContext/CartContext";

const Checkout = () => {
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [formData, setFormData] = useState(null); // State để lưu dữ liệu biểu mẫu
  const { cart, dispatch } = useCart();

  const user = JSON.parse(localStorage.getItem("loggedInUser")); // Dữ liệu người dùng đang đăng nhập
  const navigate = useNavigate();
  const [users, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      Swal.fire({
        title: "Bạn chưa đăng nhập!",
        text: "Vui lòng đăng nhập.",
        icon: "warning",
        confirmButtonText: "Đăng nhập",
      }).then(() => {
        navigate("/login"); // Điều hướng đến trang đăng nhập
      });
    } else {
      setUser(loggedInUser); // Lưu thông tin người dùng vào state
    }
  }, [navigate]);

  if (!users) return null;

  function generateOrderID() {
    const now = new Date(); // Thời gian hiện tại
    const year = now.getFullYear(); // Năm
    const month = (now.getMonth() + 1).toString().padStart(2, "0"); // Tháng
    const day = now.getDate().toString().padStart(2, "0"); // Ngày
    const randomNumber = Math.floor(1000 + Math.random() * 9000); // Số ngẫu nhiên
    return `OD${year}${month}${day}${randomNumber}`; // Ghép thành mã đơn hàng
  }

  const handleConfirm = () => {
    // Kiểm tra tính hợp lệ của giỏ hàng, formData, delivery và payment
    if (cart.length === 0) {
      Swal.fire({
        icon: "error",
        title: "Giỏ hàng rỗng",
        text: "Vui lòng thêm sản phẩm vào giỏ hàng để hoàn tất đơn hàng.",
      });
      return;
    }

    if (!formData || !selectedDelivery || !selectedPayment) {
      Swal.fire({
        icon: "error",
        title: "Vui lòng điền đầy đủ thông tin.",
        text: "Thông tin người nhận, phương thức vận chuyển và phương thức thanh toán đều cần được điền.",
      });
      return;
    }

    const orderID = generateOrderID();

    const order = {
      orderID: orderID,
      userId: user ? user.id : null, // Gắn userId từ tài khoản đang đăng nhập
      items: cart,
      deliveryMethod: selectedDelivery,
      paymentMethod: selectedPayment, // Thêm phương thức thanh toán vào đơn hàng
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
    }).then(() => {
      dispatch({ type: "DELETE_ALL" }); // Xóa giỏ hàng sau khi thanh toán
      navigate("/"); // Chuyển hướng về trang chủ sau khi đơn hàng hoàn tất
      window.scrollTo(0, 0);
    });
  };

  // Hàm xử lý dữ liệu biểu mẫu khi được gửi từ CheckoutForm
  const handleFormSubmit = (data) => {
    console.log("Received form data:", data); // Log để kiểm tra dữ liệu
    setFormData(data);
  };

  return (
    <div className="container">
      <div className="checkout-container">
        <div className="checkout-left">
          <CheckoutForm onFormSubmit={handleFormSubmit} /> {/* Truyền hàm onFormSubmit vào CheckoutForm */}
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
          {/* Nút Hoàn tất đơn hàng chỉ ở đây */}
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