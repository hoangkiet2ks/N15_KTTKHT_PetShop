import Product from './Product.jsx';
import "../../css/homePage/ProductList.css"

const ProductList = () => {
    return (
        <div className="product-list">
            <div className="container">

                <div className="block-header-content">
                    <h3 className="title">
                        <span className="text">
                            Được boss yêu thích
                        </span>
                    </h3>

                    <a href="#" className="view_all">Xem tất cả</a>
                </div>

                <div className="block-info-product">
                    <Product />
                    <Product />
                    <Product />
                    <Product />
                    <Product />
                    <Product />
                    <Product />
                    <Product />
                    <Product />
                </div>

            </div>
        </div>
    );
};

export default ProductList;
