import { Link } from "react-router-dom";
import "../../css/header/HeaderBottom.css";

const HeaderBottom = () => {
  return (
    <div className="header-bottom">
      <div className="header-bottom-container">
        <div className="header-bottom-container-wrapper">
          <div className="nav-menu">
            <ul>
              <li>
                <Link to="/">Chó</Link>
              </li>
              <li>
                <Link to="/">Mèo</Link>
              </li>
              <li>
                <Link to="/">Thiết bị thông minh</Link>
              </li>
              <li>
                <Link to="/">Hàng mới về</Link>
              </li>
              <li>
                <Link to="/">Thương hiệu</Link>
              </li>
              <li>
                <Link to="/">Pagazine chăm Boss</Link>
              </li>
              <li>
                <Link to="/news">News</Link>
              </li>{" "}
              {/* Điều hướng đến /news */}
              <li>
                <Link to="/">Today's Sale</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderBottom;
