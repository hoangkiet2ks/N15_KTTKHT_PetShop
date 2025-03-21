import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./OrderDetail.css";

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
      <p><strong>Mã đơn hàng:</strong> {order.orderID}</p>
      <p><strong>Ngày tạo:</strong> {order.date}</p>
      <p><strong>Phương thức vận chuyển:</strong> {order.deliveryMethod || "Không xác định"}</p>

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
              <td>{item.price.toLocaleString()}đ</td>
              <td>{item.quantity}</td>
              <td>{(item.price * item.quantity).toLocaleString()}đ</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="order-summary">
        <p><strong>Tổng tiền:</strong> {order.totalAmount.toLocaleString()}đ</p>
        <p><strong>Vận chuyển:</strong> {deliveryCost.toLocaleString()}đ</p>
        <h3><strong>Tổng thanh toán:</strong> {finalTotalAmount.toLocaleString()} VND</h3>
      </div>

      <a href="/account" className="back-link">Quay lại Chi tiết tài khoản</a>
    </div>
  );
};

export default OrderDetail;
