import PropTypes from "prop-types"; // Import PropTypes
import cat1 from "../../../assets/img/cat/cat1.webp";
import "./OrderSummary.css"

const OrderSummary = ({ selectedDelivery }) => {
  const deliveryCost =
    selectedDelivery === "express"
      ? 30000
      : selectedDelivery === "fast"
      ? 20000
      : selectedDelivery === "standard"
      ? 10000
      : 0;
  const total = `${250000 + deliveryCost}đ`;

  return (
    <>
      <ul>
        <li className="order-summary__item">
          <img src={cat1} alt="" className="order-summary__image" />
          <div className="order-summary__deatils">
            <p className="order-summary__title">Đồ ăn cho mèo</p>
            <p className="order-summary__quantity">Số lượng: 1</p>
            <p className="order-summary__subtotal">Thành tiền: 125,000đ</p>
          </div>
        </li>
        <li className="order-summary__item">
          <img src={cat1} alt="" className="order-summary__image" />
          <div className="order-summary__deatils">
            <p className="order-summary__title">Đồ ăn cho mèo</p>
            <p className="order-summary__quantity">Số lượng: 1</p>
            <p className="order-summary__subtotal">Thành tiền: 125,000đ</p>
          </div>
        </li>
      </ul>
      <div className="order-summary__shipping-fee">
        Phí vận chuyển:{" "}
        {selectedDelivery ? `${deliveryCost}đ` : "Chưa chọn phương thức"}
      </div>
      <div className="order-summary__total">Tổng: {total}</div>
    </>
  );
};

// Thêm propTypes để xác thực kiểu dữ liệu props
OrderSummary.propTypes = {
  selectedDelivery: PropTypes.string.isRequired, // `selectedDelivery` là string, bắt buộc
};

export default OrderSummary;
