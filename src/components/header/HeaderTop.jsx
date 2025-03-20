import { useContext } from "react";
import "../../css/header/HeaderTop.css";
import AppContext from "../../Context/AppContext/AppContext";
import { useCart } from "../../Context/PreviewCartContext/CartContext";
import { Link } from "react-router-dom";

const HeaderTop = () => {
  const { setIsCartOpen } = useContext(AppContext);

  const { cart } = useCart  ();

  const onCartClick = () => {
    setIsCartOpen(true);
  };

  return (
    <div className="header-top">
      <div className="header-top-container">
        <div className="header-top-container-wrapper">
          <div className="image-logo">
            <img src="" alt="" className="logo" />
          </div>

          <div className="search-box">
            <input
              className="input-header-top"
              type="text"
              placeholder="Nhập sản phẩm cần tìm..."
            />
            <button className="button-search">
              <i className="fa-magnifying-glass fa-solid"></i>
            </button>
          </div>

          <div className="hotline">
            Hotline
            <br />
            086 767 7891
          </div>

          <div className="icon-header-top">
            <a href="" className="icon-header-top-item">
              <i className="fa-heart fa-regular"></i>
              <br />
              Wishlist
            </a>
            <Link to={"/login"} className="icon-header-top-item">
              <i className="fa-regular fa-user"></i>
              <br />
              Đăng nhập
            </Link>

            <div
              className="icon-header-top-item"
              onClick={onCartClick}
              style={{ cursor: "pointer" }}
            >
              <i className="fa-cart-shopping fa-solid"></i>
              <div className="cart-count-bubble">
                <span className="quantity">{cart.length}</span>
              </div>
              <br />
              Giỏ hàng
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
