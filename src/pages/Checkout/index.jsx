import { useState } from "react";
// import DeliveryForm from "./DeliveryForm.jsx";
import DeliveryMethod from "./DeliveryMethod";
import PaymentMethod from "./PaymentMethod";
import OrderSummary from "./OrderSummary";
import "./Checkout.css";
import CheckoutForm from "./CheckoutForm";
import "bootstrap/dist/css/bootstrap.min.css";
// import GoBack from "../../components/GoBack";

const Checkout = () => {
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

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

            <button className="checkout-button">Hoàn tất đơn hàng</button>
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
