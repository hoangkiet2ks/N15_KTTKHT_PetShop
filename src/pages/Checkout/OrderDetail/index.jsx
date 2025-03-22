import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./OrderDetail.css";
import AppContext from "../../../Context/AppContext/AppContext";

const calculateDeliveryCost = (deliveryMethod) => {
  return deliveryMethod === "express"
    ? 30000
    : deliveryMethod === "fast"
    ? 20000
    : deliveryMethod === "standard"
    ? 10000
    : 0; // Mặc định là 0 nếu không có phương thức giao hàng
};

const OrderDetail = () => {
  const { orderID } = useParams();
  const [order, setOrder] = useState(null);
  const { formatCurrency } = useContext(AppContext);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const selectedOrder = storedOrders.find((o) => o.orderID === orderID);
    setOrder(selectedOrder);
  }, [orderID]);

  if (!order) {
    return <p>Không tìm thấy đơn hàng!</p>;
  }

  const deliveryCost = calculateDeliveryCost(order.deliveryMethod);
  const finalTotalAmount = order.totalAmount + deliveryCost;

  return (
    <div className="container order-detail-container">
      <h2>Chi Tiết Đơn Hàng</h2>
      <div className="order-info">
        <p>
          <strong>Mã đơn hàng:</strong> {order.orderID}
        </p>
        <p>
          <strong>Ngày tạo:</strong> {order.date}
        </p>
      </div>

      <h3>Danh sách sản phẩm:</h3>
      <table className="order-table">
        <thead>
          <tr>
            <th>Sản Phẩm</th>
            <th>Giá</th>
            <th>Số Lượng</th>
            <th>Tổng</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item, index) => (
            <tr key={index}>
              <td>{item.productName}</td>
              <td>{formatCurrency(item.price)}</td>
              <td>{item.quantity}</td>
              <td>{formatCurrency(item.price * item.quantity)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="order-summary">
        <p>
          <strong>Tổng tiền:</strong> {formatCurrency(order.totalAmount)}
        </p>
        <p>
          <strong>Vận chuyển:</strong> {formatCurrency(deliveryCost)}
        </p>
        <p>
          <strong>Tổng thanh toán:</strong> {formatCurrency(finalTotalAmount)}
        </p>
      </div>

      <Link to="/orders" className="back-link">
        Quay lại lịch sử đặt hàng
      </Link>
    </div>
  );
};

export default OrderDetail;
