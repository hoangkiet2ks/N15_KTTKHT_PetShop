import React, { useState, useEffect, useContext, useRef } from "react";
import "../../css/header/HeaderTop.css";
import AppContext from "../../Context/AppContext/AppContext";
import { useCart } from "../../Context/PreviewCartContext/CartContext";
import { useProducts } from "../../Context/PreviewCartContext/ProductProvider";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/img/logo_paddy_desktop_155x.avif";

const HeaderTop = () => {
  const { setIsCartOpen } = useContext(AppContext);
  const { cart } = useCart();
  const { products } = useProducts();
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  // State cho chức năng tìm kiếm
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Ref để tham chiếu đến search-box
  const searchBoxRef = useRef(null);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedInUser) {
      const userInfo = users.find((u) => u.email === loggedInUser.email);
      setUser(userInfo);
    }
  }, []);

  const filterProducts = (keyword) => {
    if (!keyword) {
      setSearchResults([]);
      return;
    }

    setIsLoading(true);

    const filtered = products.filter((product) =>
      product.productName.toLowerCase().includes(keyword.toLowerCase())
    );

    setSearchResults(filtered);
    setIsLoading(false);
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm) {
        filterProducts(searchTerm);
        setIsSearchOpen(true);
      } else {
        setIsSearchOpen(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, products]);

  // Đóng khung tìm kiếm khi click ra ngoài, nhưng giữ nguyên searchTerm
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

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
            <Link to="/">
              <img src={logo} alt="" className="logo" />
            </Link>
          </div>

          <div className="search-box" ref={searchBoxRef}>
            <input
              className="input-header-top"
              type="text"
              placeholder="Nhập sản phẩm cần tìm..."
              value={searchTerm}
              onChange={handleInputChange}
            />
            {isSearchOpen && searchTerm && (
              <div className="search-results">
                {isLoading ? (
                  <p>Đang tải...</p>
                ) : searchResults.length > 0 ? (
                  <div className="product-grid">
                    {searchResults.map((product) => (
                      <Link to={`/product/${product.id}`} key={product.id}>
                        <button className="product-item-btn">
                          <div className="product-item">
                            <img
                              src={product.images[0]}
                              alt={product.productName}
                              className="product-image"
                            />
                            <div className="product-details">
                              <span className="product-brand">
                                {product.brandName}
                              </span>
                              <h3 className="product-name">
                                {product.productName}
                              </h3>
                              <div className="product-prices">
                                <span className="original-price">
                                  {product.price[0].toLocaleString("vi-VN")} VNĐ
                                </span>
                                <span className="discounted-price">
                                  {(
                                    product.price[0] *
                                    (1 - product.discountPercentage / 100)
                                  ).toLocaleString("vi-VN")}{" "}
                                  VNĐ
                                </span>
                              </div>
                              <button className="favorite-btn">❤️</button>
                            </div>
                          </div>
                        </button>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p>Không tìm thấy sản phẩm phù hợp</p>
                )}
              </div>
            )}
            <button className="button-search">
              <i className="fa-solid fa-magnifying-glass"></i>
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
