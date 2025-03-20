import "../../css/previewCart/PreviewCartItem.css";
import { useCart } from "../../Context/PreviewCartContext/hooks";
import * as actions from "../../Context/PreviewCartContext/actions";
import AppContext from "../../Context/AppContext/AppContext";
import { useContext } from "react";

const PreviewCartItem = ({ item }) => {

    if (!item) {
        return null; // Tránh render component khi dữ liệu chưa sẵn sàng
    }

    const { formatCurrency } = useContext(AppContext);

    const [, dispatch] = useCart();

    const handleRemoveItem = () => {
        dispatch(actions.removeFromCart(item.id));
    }

    const handleIncreaseQuantity = () => {
        dispatch(actions.increaseQuantity(item.id));
    }

    const handleDecreaseQuantity = () => {
        dispatch(actions.decreaseQuantity(item.id));
    }

    return (
        <li className="preview-cart-item" key={item.id}>
            {/* Hình ảnh sản phẩm */}
            <div className="preview-cart-item-image">
                <img src={item.image} alt={item.title} />
            </div>

            {/* Thông tin sản phẩm */}
            <div className="preview-cart-item-content">
                <a href="#" className="preview-cart-item-name">{item.title}</a>

                <div className="preview-cart-item-options">
                    <span className="preview-cart-item-variant">
                        {item.size?.[0]?.label || "N/A"}
                    </span>

                    <a href="#" className="preview-cart-item-edit">
                        <i className="fa-regular fa-pen-to-square"></i>
                    </a>
                </div>

                {/* Số lượng & Giá */}
                <div className="preview-cart-item-change">
                    <span className="preview-cart-item-price">{formatCurrency(item.totalPrice)}</span>
                    <div className="preview-cart-item-quantity">
                        <button className="preview-cart-item-quantity-btn" onClick={handleDecreaseQuantity}>-</button>
                        <span className="preview-cart-item-quantity-number">{item.quantity}</span>
                        <button className="preview-cart-item-quantity-btn" onClick={handleIncreaseQuantity}>+</button>
                    </div>
                </div>
            </div>

            {/* Xóa sản phẩm */}
            <a href="#" className="preview-cart-item-remove" onClick={handleRemoveItem}>
                <i className="fa-solid fa-xmark"></i>
            </a>
        </li>
    );
};

export default PreviewCartItem;