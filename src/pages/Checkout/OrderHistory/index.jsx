import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./OrderHistory.css"; // CSS tùy chọn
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
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const { formatCurrency } = useContext(AppContext);

  useEffect(() => {
    // Lấy dữ liệu đơn hàng từ localStorage
    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const filteredOrders = allOrders.filter(order => order.userId === user.id);
    setOrders(filteredOrders);
  }, []);

  return (
    <div className="container order-history-container mt-5">
      <h2>Lịch Sử Đơn Hàng</h2>
      {orders.length === 0 ? (
        <p>Không có đơn hàng nào được lưu.</p>
      ) : (
        <div className="order-history-list">
          {orders.map((order) => (
            <div key={order.orderID} className="order-card border p-3 mb-4">
              <p>
                <strong>Mã đơn hàng:</strong> {order.orderID}
              </p>
              <p>
                <strong>Ngày tạo:</strong> {order.date}
              </p>
              <p>
                <strong>Phương thức vận chuyển:</strong> {getDeliveryMethodLabel(order.deliveryMethod)}
              </p>
              <p>
                <strong>Tổng tiền:</strong> {formatCurrency(order.totalAmount)}
              </p>
              <Link
                to={`/orders/${order.orderID}`}
                className="btn btn-primary"
              >
                Xem chi tiết đơn hàng
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
