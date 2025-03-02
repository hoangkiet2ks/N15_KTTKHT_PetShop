import Product from './Product.jsx';
import "../../../css/homePage/products/ProductList.css";
import product1 from "../../../assets/img/products/product1.webp";

const products = [
    {
        id: 1,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 2,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 3,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 4,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 5,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 6,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 7,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 8,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 9,
        image: product1,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Trưởng Thành Nuôi Trong Nhà Royal Canin Indoor",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
];

const ProductList = () => {
    return (
        <div className="product-list">
            <div className="container">
                <div className="block-header-content">
                    <h3 className="title">
                        <span className="text">Được boss yêu thích</span>
                    </h3>
                    <a href="#" className="view_all">Xem tất cả</a>
                </div>

                <div className="block-info-product">
                    {products.map((product) => (
                        <Product
                            key={product.id}
                            image={product.image}
                            title={product.title}
                            description={product.description}
                            originalPrice={product.originalPrice}
                            salePrice={product.salePrice}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductList;
