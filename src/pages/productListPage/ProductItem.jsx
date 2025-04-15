// import { useContext, useState } from "react";
// import PropTypes from "prop-types";
// // import { motion } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";
// import AppContext from "../../Context/AppContext/AppContext";

// function ProductItem({ item }) {
//   const [currentImage, setCurrentImage] = useState(item.images[0]);
//   const navigate = useNavigate();
//   const { formatCurrency } = useContext(AppContext);

//   const handleClick = () => {
//     navigate(`/product/${item.id}`);
//   };

//   return (
//     <div
      // className="product__item"
      // onMouseEnter={() => setCurrentImage(item.images[1] || item.images[0])}
      // onMouseLeave={() => setCurrentImage(item.images[0])}
      // style={{ cursor: "pointer" }}
//     >
//       <div className="product__image">
//         <img
//           src={currentImage}
//           className="card-img-top"
//           alt={item.productName}
//           onClick={handleClick}
//         />
//         <div className="product__button">
//           <a>Thêm vào giỏ hàng</a>
//         </div>
//       </div>

//       <div className="product__body">
//         <h5 className="product__title">{item.brandName}</h5>
//         <Link to={`/product/${item.id}`} className="product__description">
//           {item.productName}
//         </Link>
//         <div className="price">
//           <div className="price__regular">
//             <s>{formatCurrency(Number(item.price[0]))}</s>
//           </div>
//           <span className="price__separator">|</span>
//           <div className="price__sale">
//             {formatCurrency(Number(item.price[0] * (100 - item.discountPercentage)) / 100)}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// ProductItem.propTypes = {
//   item: PropTypes.shape({
//     id: PropTypes.number.isRequired,
//     images: PropTypes.arrayOf(PropTypes.string).isRequired,
//     productName: PropTypes.string.isRequired,
//     brandName: PropTypes.string.isRequired,
//     description: PropTypes.string,
//     price: PropTypes.arrayOf(PropTypes.number).isRequired,
//     discountPercentage: PropTypes.number.isRequired,
//   }).isRequired,
// };

// export default ProductItem;

