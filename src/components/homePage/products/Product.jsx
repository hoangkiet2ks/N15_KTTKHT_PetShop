import "../../../css/homePage/products/Product.css";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import AppContext from "../../../Context/AppContext/AppContext";
import PropTypes from "prop-types";
import { useCart } from "../../../Context/PreviewCartContext/CartContext";
import { toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


const Product = ({ item }) => {
  const { setIsCartOpen, formatCurrency } = useContext(AppContext);
  const { dispatch } = useCart();
  const navigate = useNavigate();
  const hasFlavors = item?.flavors?.length > 0;
  const hasTypes = item?.type?.length > 0;

  const [showModal, setShowModal] = useState(false);
  const [selectedFlavor, setSelectedFlavor] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedType, setSelectedType] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const notify = () => {
    toast.success('Thêm vào giỏ hàng thành công!', {
      position: "bottom-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      transition: Bounce,
    });
  }

  const availableSize = hasFlavors
    ? selectedFlavor?.size || [] // Giữ nguyên tất cả kích thước, không lọc
    : item.size || [];

  const selectedIndex = availableSize.findIndex(
    (size) => size.label === selectedSize
  );
  const validIndex = selectedIndex !== -1 ? selectedIndex : 0;

  const pricePerUnit =
    (item.price?.[validIndex] || 0) * (1 - item.discountPercentage / 100);

  const hasOptions =
    item.type?.length || item.flavors?.length || item.size?.length;

  const handleClick = () => {
    navigate(`/product/${item.id}`);
  };

  const handleAddToCart = () => {
    if (hasOptions) {
      setShowModal(true);
    } else {
      dispatch({
        type: "ADD_TO_CART",
        payload: { ...item, quantity },
      });
    }
  };

  const handleConfirmAddToCart = () => {
    if (!selectedSize && availableSizes.length > 0) {
      console.log("Chưa chọn size, không thêm vào giỏ hàng!");
      return;
    }

    dispatch({
      type: "ADD_TO_CART",
      payload: {
        ...item,
        type: selectedType,
        flavor: selectedFlavor ? selectedFlavor.label : null,
        size: selectedSize,
        price: pricePerUnit,
        quantity: quantity,
      },
    });

    setShowModal(false);
    setIsCartOpen(true);
  };

  // Cập nhật danh sách size theo flavor
  const availableSizes = selectedFlavor ? selectedFlavor.size : item.size || [];

  return (
    <div className="card">
      <div className="image">
        <img
          src={item.images[0]}
          className="card-img-top"
          alt={item.productName}
          onClick={handleClick}
        />
        <div className="addCart-box">
          <button className="btn btn-light" onClick={handleAddToCart}>
            Thêm vào giỏ hàng
          </button>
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

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Chọn tùy chọn</h2>

            {hasFlavors && (
              <div className="flavor">
                <p className="flavor-title">
                  <strong>Vị:</strong> {selectedFlavor?.label || ""}
                </p>
                <div className="flavor_options">
                  {item.flavors.map((flavor, index) => (
                    <button
                      key={index}
                      className={`flavor-btn ${selectedFlavor?.label === flavor.label ? "selected" : ""
                        } ${!flavor.available ? "disabled" : ""}`}
                      onClick={() => {
                        if (flavor.available) {
                          setSelectedFlavor(flavor);
                          setSelectedSize(flavor.size?.[0]?.label || "");
                        }
                      }}
                      disabled={!flavor.available}
                    >
                      {flavor.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {availableSizes.length > 0 && (
              <div className="size">
                <p className="size-title">
                  <strong>Size:</strong> {selectedSize}
                </p>
                <div className="size_options">
                  {availableSizes.map((size, index) => (
                    <button
                      key={index}
                      className={`size-btn ${selectedSize === size.label ? "selected" : ""
                        } ${!size.available ? "disabled" : ""}`}
                      onClick={() =>
                        size.available && setSelectedSize(size.label)
                      }
                      disabled={!size.available}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {hasTypes && !hasFlavors && item.type?.length > 0 && (
              <div className="type">
                <p className="type-title">
                  <strong>Loại:</strong> {selectedType?.label || ""}
                </p>
                <div className="type_options">
                  {item.type.map((type, index) => (
                    <button
                      key={index}
                      className={`type-btn ${selectedType?.label === type.label ? "selected" : ""
                        } ${!type.available ? "disabled" : ""}`}
                      onClick={() => type.available && setSelectedType(type)}
                      disabled={!type.available}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="option_group">
              <strong>Số lượng:</strong>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                -
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>

            <div className="button_group">
              <button
                className="confirm-btn"
                onClick={() => {
                  handleConfirmAddToCart();
                  notify();
                }}
                disabled={
                  (hasFlavors && !selectedFlavor) ||
                  (availableSizes.length > 0 && !selectedSize) ||
                  (hasTypes && !selectedType && !hasFlavors) // Chỉ bắt buộc chọn type nếu không có flavor
                }
              >
                Thêm
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

Product.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.number.isRequired,
    images: PropTypes.arrayOf(PropTypes.string).isRequired,
    productName: PropTypes.string.isRequired,
    brandName: PropTypes.string.isRequired,
    discountPercentage: PropTypes.number.isRequired,
    price: PropTypes.arrayOf(PropTypes.number).isRequired,
    size: PropTypes.array,
    type: PropTypes.array,
    flavors: PropTypes.array,
  }).isRequired,
};

export default Product;
