import "../../css/previewCart/PreviewCartItem.css";
import { useContext } from "react";
import AppContext from "../../Context/AppContext/AppContext";
import { useCart } from "../../Context/PreviewCartContext/CartContext";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

const PreviewCartItem = ({ item }) => {
  if (!item) {
    return null;
  }

  const { formatCurrency } = useContext(AppContext);
  const { dispatch } = useCart();

  const handleDelete = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };
  
  const handleUp = (item) => {
  dispatch({
    type: "UPDATE_QUANTITY",
    payload: { 
      id: item.id, 
      size: item.size, 
      flavor: item.flavor, 
      type: item.type, 
      amount: 1 
    }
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
        amount: -1 
      }
    });
  }
};

  return (
    <li className="preview-cart-item">
      <div className="preview-cart-item-image">
        <img src={item.images[0]} alt={item.productName} />
      </div>

      <div className="preview-cart-item-content">
        <Link to={`/product/${item.id}`} className="preview-cart-item-name">
          {item.productName}
        </Link>

        <div className="preview-cart-item-options">
          {item.type && <span>Loại: {item.type.label}</span>}
          {item.flavor && <span>Hương vị: {item.flavor}</span>}
          {item.size && <span>Kích thước: {item.size}</span>}
          <a href="#" className="preview-cart-item-edit">
            <i className="fa-regular fa-pen-to-square"></i>
          </a>
        </div>

        <div className="preview-cart-item-change">
          <span className="preview-cart-item-price">
            {formatCurrency(item.price)}
          </span>
          <div className="preview-cart-item-quantity">
            <button
              className="preview-cart-item-quantity-btn"
              onClick={() => handleDown(item)}
            >
              -
            </button>
            <span className="preview-cart-item-quantity-number">
              {item.quantity}
            </span>
            <button
              className="preview-cart-item-quantity-btn"
              onClick={() => handleUp(item)}
            >
              +
            </button>
          </div>
        </div>
      </div>

      <a
        href="#"
        className="preview-cart-item-remove"
        onClick={() => handleDelete(item.id)}
      >
        <i className="fa-solid fa-xmark"></i>
      </a>
    </li>
  );
};

PreviewCartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    productName: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    type: PropTypes.shape({
      label: PropTypes.string,
    }),
    flavor: PropTypes.string,
    size: PropTypes.string,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
};

export default PreviewCartItem;
