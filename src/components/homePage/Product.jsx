import "../../css/homePage/Product.css"
import product1 from "../../assets/img/products/product1.webp";

const Product = () => {
    return (
        <div className="card">
            <div className="image">
                <img src={product1} className="card-img-top" alt="..." />
                <div className="addCart-box">
                    <a href="#" className="btn btn-light">Thêm vào giỏ hàng</a>
                </div>
            </div>

            <div className="card-body">
                <h5 className="card-title">Royal Canin</h5>
                <a href="#">Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor</a>

                <div className="price">
                    <div className="price-regular">
                        <s className="price-regular-item">
                            132.000 ₫
                        </s>
                    </div>
                    <div className="price-compare">
                    </div>
                    <div className="price-sale">
                        <p className="price-sale-item">
                            124.000 ₫
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;
