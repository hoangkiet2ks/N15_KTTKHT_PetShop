import { useState } from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function ProductItem({ item }) {
  const [currentImage, setCurrentImage] = useState(item.images[0]);
  const navigate = useNavigate();

  const handleClick = () => {
    console.log("Navigating to:", `/product/${item.id}`);
    navigate(`/product/${item.id}`);
  };
  

  return (
    <div
      className="product__item"
      onMouseEnter={() => setCurrentImage(item.images[1] || item.images[0])}
      onMouseLeave={() => setCurrentImage(item.images[0])}
      onClick={handleClick} // Chuyển hướng khi click vào sản phẩm
      style={{ cursor: "pointer" }}
    >
      <motion.img
        className="product__image"
        src={currentImage}
        alt={item.productName}
        initial={{ opacity: 0.5, scale: 1 }}
        animate={{ opacity: 1, scale: 1.1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      />
      <h3 className="product__title">{item.productName}</h3>
      <div className="product__price-new">
        {(item.price[0] * (100 - item.discountPercentage)) / 100}đ
      </div>
      <div className="product__price-old">{item.price[0]}đ</div>
      <div className="product__percent">{item.discountPercentage}%</div>
      <div className="product__button">
        <a>Thêm Vào Giỏ</a>
      </div>
    </div>
  );
}

ProductItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    productName: PropTypes.string.isRequired,
    price: PropTypes.arrayOf(PropTypes.number).isRequired,
    discountPercentage: PropTypes.number.isRequired,
  }).isRequired,
};

export default ProductItem;
