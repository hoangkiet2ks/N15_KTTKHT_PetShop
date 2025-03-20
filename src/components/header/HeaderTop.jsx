import { useContext, useEffect, useState } from "react";
import "../../css/header/HeaderTop.css";
import AppContext from "../../Context/AppContext/AppContext";
import { useCart } from "../../Context/PreviewCartContext/CartContext";
import { Link, useNavigate } from "react-router-dom";

const HeaderTop = () => {
  const { setIsCartOpen } = useContext(AppContext);
  const { cart } = useCart();
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
      const userInfo = users.find((u) => u.email === loggedInUser.email);
      setUser(userInfo);
    }
  }, []);

  const onCartClick = () => {
    setIsCartOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setDropdownOpen(false);
    navigate("/");
    window.location.reload();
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

            {user ? (
              <div
                className="icon-header-top-item"
                style={{ position: "relative" }}
              >
                <div
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{
                    cursor: "pointer",

                    alignItems: "center",
                  }}
                >
                  <i className="fa-regular fa-user"></i>
                  <br />
                  {user.name}
                  <i
                    className="fa-caret-down fa-solid"
                    style={{ marginLeft: "5px" }}
                  ></i>
                </div>

                {dropdownOpen && (
                  <div
                    align="end"
                    style={{
                      gap: "20px",
                      paddingLeft: "30px",
                      minWidth: "260px",
                    }}
                    className="dropdown-menu"
                  >
                    <Link to="/profile" className="dropdown-item">
                      Account Information
                    </Link>
                    <span
                      onClick={handleLogout}
                      className="dropdown-item logout"
                    >
                      Log out
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <Link to={"/login"} className="icon-header-top-item">
                <i className="fa-regular fa-user"></i>
                <br />
                Đăng nhập
              </Link>
            )}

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
