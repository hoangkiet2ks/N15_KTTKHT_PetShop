import { Link, useNavigate } from "react-router-dom";
import "../../css/previewCart/Cart.css";
import { useCart } from "../../Context/PreviewCartContext/CartContext";
import { useContext, useEffect, useState } from "react";
import AppContext from "../../Context/AppContext/AppContext";
import EmptyCart from "./EmptyCart";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";

const Cart = () => {
  const { cart, dispatch } = useCart();
  const { formatCurrency } = useContext(AppContext);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      Swal.fire({
        title: "Bạn chưa đăng nhập!",
        text: "Vui lòng đăng nhập để xem giỏ hàng.",
        icon: "warning",
        confirmButtonText: "Đăng nhập",
      }).then(() => {
        navigate("/login"); // Điều hướng đến trang đăng nhập
      });
    } else {
      setUser(loggedInUser); // Lưu thông tin người dùng vào state
    }
  }, [navigate]);

  if (!user) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleUp = (item) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: {
        id: item.id,
        size: item.size,
        flavor: item.flavor,
        type: item.type,
        amount: 1,
      },
    });
  };

  const handleDown = (item) => {
    if (item.quantity > 1) {
      dispatch({
        type: "UPDATE_QUANTITY",
        payload: {
          id: item.id,
          size: item.size,
          flavor: item.flavor,
          type: item.type,
          amount: -1,
        },
      });
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Bạn có chắc muốn xóa không?",
      text: "Nếu xóa thì bạn không thể khôi phục lại được!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "green",
      cancelButtonColor: "#d33",
      confirmButtonText: "Vẫn xóa!",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch({ type: "REMOVE_FROM_CART", payload: id });
        Swal.fire({
          title: "Đã xóa!",
          text: "Bạn đã xóa thành công.",
          icon: "success",
        });
      }
    });
  };

  // const handleDelete = (id) => {
  //   dispatch({ type: "REMOVE_FROM_CART", payload: id });
  // };

  return (
    <div className="container cart py-5">
      {cart.length === 0 ? (
        <EmptyCart />
      ) : (
        <>
          <h2 className="product__heading mb-3 text-center">
            GIỎ HÀNG CỦA BẠN
          </h2>
          <div className="row align-items-start">
            <div className="col-12 col-md-8 product">
              <table className="table cart__list">
                <thead>
                  <tr>
                    <th className="text-start">Sản phẩm</th>
                    <th className="text-center">Giá</th>
                    <th className="text-center">Số lượng</th>
                    <th className="text-center">Tổng</th>
                    <th className="text-center"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.id} className="cart-row">
                      <td>
                        <div className="cart-product">
                          <img
                            src={item.images[0]}
                            alt={item.productName}
                            className="cart-product-img"
                          />
                          <div className="cart-product-info">
                            <p>{item.productName}</p>
                            <span>{item.brandName}</span>
                          </div>
                        </div>
                      </td>
                      <td className="text-center">
                        {formatCurrency(item.price)}
                      </td>
                      <td className="text-center">
                        <div className="quantity-control">
                          <button
                            className="quantity-btn"
                            onClick={() => handleDown(item)}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            className="quantity-btn"
                            onClick={() => handleUp(item)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="text-center">
                        {formatCurrency(item.price * item.quantity)}
                      </td>
                      <td className="text-center">
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="col-12 col-md-4">
              <div className="cart-summary p-4 border rounded">
                <h5 className="mb-3">TỔNG SỐ TIỀN</h5>
                <div className="d-flex justify-content-between">
                  <span>Tổng số tiền:</span>
                  <strong>{formatCurrency(total)}</strong>
                </div>
                <input
                  type="text"
                  className="form-control my-3"
                  placeholder="Mã khuyến mãi"
                />
                <div className="d-flex justify-content-between">
                  <span>Tổng:</span>
                  <strong>{formatCurrency(total)}</strong>
                </div>
                <Link to="/checkout" className="btn btn-dark w-100 mt-2">
                  Đi Đến Trang Thanh Toán
                </Link>
                <Link to="/" className="btn btn-warning w-100 mt-2">
                  Tiếp Tục Mua Sắm
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
