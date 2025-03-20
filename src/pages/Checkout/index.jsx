import { useState } from "react";
import DeliveryMethod from "./DeliveryMethod";
import PaymentMethod from "./PaymentMethod";
import OrderSummary from "./OrderSummary";
import "./Checkout.css";
import CheckoutForm from "./CheckoutForm";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";

const Checkout = () => {
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

  const handleConfirm = () => {
    Swal.fire({
      icon: "success",
      title: "Hoàn tất đơn hàng!",
      showConfirmButton: false,
      timer: 2000,
    });
  }

  return (
    <>
      <div className="container">
        <div className="checkout-container">
          <div className="checkout-left">
            {/* <GoBack /> */}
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

            <button className="checkout-button" onClick={handleConfirm}>Hoàn tất đơn hàng</button>
          </div>
          <div className="checkout-right">
            <OrderSummary selectedDelivery={selectedDelivery} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
