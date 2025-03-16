import "../../../css/homePage/products/Product.css";
import { Link } from "react-router-dom";
import { useCart } from "../../../Context/PreviewCartContext/hooks";
import * as actions from "../../../Context/PreviewCartContext/actions";
import { useContext } from "react";
import AppContext from "../../../Context/AppContext/AppContext";

const Product = ({ id, image, title, description, originalPrice, salePrice }) => {

  const { formatCurrency } = useContext(AppContext);

  const [, dispatch] = useCart();

  const handleAddToCart = () => {
    const product = { id, image, title, description, originalPrice, salePrice };
    console.log("Adding product to cart:", product);
    dispatch(actions.addToCart(product));
  }

  return (
    <div className="card">
      <div className="image">
        <Link to={`product_detail`}>
          <img src={image} className="card-img-top" alt={title} />
        </Link>
        <div className="addCart-box">
          <a href="#" className="btn btn-light" onClick={handleAddToCart}>
            Thêm vào giỏ hàng
          </a>
        </div>
      </div>

      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <a href={`/product_detail`} className="product_description">{description}</a>
        <div className="price">
          <div className="price-regular">
            <s className="price-regular-item">{formatCurrency(originalPrice)}</s>
          </div>
          <div className="price-compare">
            {/* Có thể thêm giá so sánh nếu cần */}
          </div>
          <div className="price-sale">
            <p className="price-sale-item">{formatCurrency(salePrice)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
