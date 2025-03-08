import "../../css/previewCart/PreviewCartItem.css";

const PreviewCartItem = ({ item }) => {
    return (
        <li className="preview-cart-item">
            {/* Hình ảnh sản phẩm */}
            <div className="preview-cart-item-image">
                <img src={item.image} alt={item.name} />
            </div>

            {/* Thông tin sản phẩm */}
            <div className="preview-cart-item-content">
                <a href="#" className="preview-cart-item-name">{item.name}</a>

                <div className="preview-cart-item-options">
                    <span className="preview-cart-item-variant">{item.variant}</span>
                    <a href="#" className="preview-cart-item-edit">
                        <i className="fa-regular fa-pen-to-square"></i>
                    </a>
                </div>

                {/* Số lượng & Giá */}
                <div className="preview-cart-item-change">
                    <span className="preview-cart-item-price">{item.price.toLocaleString()}₫</span>
                    <div className="preview-cart-item-quantity">
                        <button className="preview-cart-item-quantity-btn">-</button>
                        <span className="preview-cart-item-quantity-number">{item.quantity}</span>
                        <button className="preview-cart-item-quantity-btn">+</button>
                    </div>
                </div>
            </div>

            {/* Xóa sản phẩm */}
            <a href="#" className="preview-cart-item-remove">
                <i className="fa-solid fa-xmark"></i>
            </a>
        </li>
    );
};

export default PreviewCartItem;

