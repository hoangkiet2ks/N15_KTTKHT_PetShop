import "../../../css/homePage/products/Product.css";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../../Context/PreviewCartContext/hooks";
import * as actions from "../../../Context/PreviewCartContext/actions";
import { useContext } from "react";
import AppContext from "../../../Context/AppContext/AppContext";
import PropTypes from "prop-types";

const Product = ({ item }) => {
  const { formatCurrency } = useContext(AppContext);
  const [, dispatch] = useCart();

  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`/product/${item.id}`);
  };

  const handleAddToCart = (e) => {
    e.preventDefault(); // Ngăn chặn chuyển trang khi click vào link
    const product = {
      id: item.id,
      image: item.images[0],
      title: item.productName,
      description: item.description,
      originalPrice: item.price[0],
      salePrice: (item.price[0] * (100 - item.discountPercentage)) / 100,
      size: item.size
    };
    console.log("Adding product to cart:", product);
    dispatch(actions.addToCart(product));
  };

  return (
    <div className="card">
      <div className="image">
        <img
          src={item.images[0]}
          className="card-img-top"
          alt={item.productName} onClick={handleClick}
        />
        <div className="addCart-box">
          <a href="#" className="btn btn-light" onClick={handleAddToCart}>
            Thêm vào giỏ hàng
          </a>
        </div>
      </div>

      <div className="card-body">
        <h5 className="card-title">{item.brandName}</h5>
        <Link to={`/product/${item.id}`} className="product_description">
          {item.productName}
        </Link>
        <div className="card-price">
          <div className="price-regular">
            <s className="price-regular-item">
              {formatCurrency(item.price[0])}
            </s>
          </div>
          <div className="price-compare">
            {/* Có thể thêm giá so sánh nếu cần */}
          </div>
          <div className="price-sale">
            <p className="price-sale-item">
              {formatCurrency(
                (item.price[0] * (100 - item.discountPercentage)) / 100
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

Product.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    productName: PropTypes.string.isRequired,
    brandName: PropTypes.string.isRequired,
    description: PropTypes.string,
    price: PropTypes.arrayOf(PropTypes.number).isRequired,
    discountPercentage: PropTypes.number.isRequired,
    size: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
};

export default Product;
