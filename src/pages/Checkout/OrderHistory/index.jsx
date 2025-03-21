import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./OrderHistory.css"; // CSS cho bảng
import AppContext from "../../../Context/AppContext/AppContext";

const getDeliveryMethodLabel = (deliveryMethod) => {
  switch (deliveryMethod) {
    case "express":
      return "Vận chuyển hỏa tốc";
    case "fast":
      return "Vận chuyển nhanh";
    case "standard":
      return "Vận chuyển tiêu chuẩn";
    default:
      return "Không xác định";
  }
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("loggedInUser")) || {};
  const { formatCurrency } = useContext(AppContext);

  useEffect(() => {
    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const filteredOrders = allOrders.filter(
      (order) => order.userId === user?.id
    );
    setOrders(filteredOrders);
  }, []);

  return (
    <div className="container order-history-container mt-5">
      <h2>Lịch sử Đặt Hàng</h2>
      {orders.length === 0 ? (
        <p className="no-orders">Không có đơn hàng nào được lưu.</p>
      ) : (
        <table className="order-history-table">
          <thead>
            <tr>
              <th>Mã Đơn Hàng</th>
              <th>Ngày Tạo</th>
              <th>Phương Thức Vận Chuyển</th>
              <th>Tổng Tiền</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.orderID}>
                <td>
                  <Link to={`/orders/${order.orderID}`}>{order.orderID}</Link>
                </td>
                <td>{order.date}</td>
                <td>{getDeliveryMethodLabel(order.deliveryMethod)}</td>
                <td>{formatCurrency(order.totalAmount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrderHistory;
