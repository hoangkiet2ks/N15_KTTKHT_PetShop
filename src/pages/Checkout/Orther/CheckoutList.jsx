// import { useNavigate } from "react-router-dom";
// import "./Checkout.scss";
// import { useDispatch, useSelector } from "react-redux";
// import { deleteAll } from "../../actions/cart";
import cat1 from "../../assets/img/cat/cat1.webp";

function CheckoutList() {
  // const navigate = useNavigate();
  // const dispatch = useDispatch();
  // const cart = useSelector((state) => state.cartReducer || []);

  // const total = cart.reduce((sum, item) => 
  //   sum + ((item.info.price * (100 - item.info.discountPercentage)) / 100) * item.quantity, 0
  // );

  // const handleConfirmPayment = () => {
  //   console.log("Thanh toán thành công với đơn hàng:", cart);
  //   dispatch(deleteAll());
  //   navigate("/"); // Quay về trang chủ sau khi thanh toán
  // };

  // const handleCancel = () => {
  //   navigate("/cart");
  // };

  return (
    <div className="checkout">
      {/* {cart.length > 0 ? ( */}
        <>
          <ul>
            {/* {cart.map((item, index) => ( */}
              <li className="checkout__item">
                <img src={cat1} alt="" className="checkout__image" />
                <div className="checkout__details">
                  <span className="checkout__title">Do an cho meo</span>
                  <span className="checkout__quantity">Số lượng: 3</span>
                  <span className="checkout__subtotal">
                    Thành tiền: 10000d
                  </span>
                </div>
              </li>
            {/* ))} */}
          </ul>
          <div className="checkout__total">Tổng tiền: 30000d</div>
        </>
    {/* //   ) : ( */}
    {/* //     <p>Không có sản phẩm nào trong giỏ hàng.</p> */}
    {/* //   )} */}
     </div>
  );
}

export default CheckoutList;
