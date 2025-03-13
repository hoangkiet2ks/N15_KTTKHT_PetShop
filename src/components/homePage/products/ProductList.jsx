import Product from './Product.jsx';
import "../../../css/homePage/products/ProductList.css";
import product1 from "../../../assets/img/products/product1.webp";
import product2 from "../../../assets/img/products/product2.webp";
import product3 from "../../../assets/img/products/product3.webp";
import product4 from "../../../assets/img/products/product4.webp";
import product5 from "../../../assets/img/products/product5.webp";
import product6 from "../../../assets/img/products/product6.webp";
import product7 from "../../../assets/img/products/product7.webp";
import product8 from "../../../assets/img/products/product8.webp";
import product9 from "../../../assets/img/products/product9.webp";
import product10 from "../../../assets/img/products/product10.webp";
import product11 from "../../../assets/img/products/product11.webp";
import product12 from "../../../assets/img/products/product12.webp";
import { useCart } from '../../../store/hooks.jsx';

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
        image: product2,
        title: "Royal Canin",
        description: "Thức Ăn Hạt Cho Mèo Lớn Anh Lông Ngắn Royal Canin British Shorthair",
        originalPrice: "132.000 ₫",
        salePrice: "124.000 ₫"
    },
    {
        id: 3,
        image: product3,
        title: "Whiskas",
        description: "Thức Ăn Hạt Cho Mèo Vị Cá Biển Whiskas Ocean Fish",
        originalPrice: "150.000 ₫",
        salePrice: "139.000 ₫"
    },
    {
        id: 4,
        image: product4,
        title: "Me-O",
        description: "Thức Ăn Hạt Cho Mèo Vị Cá Ngừ Me-O Tuna",
        originalPrice: "120.000 ₫",
        salePrice: "110.000 ₫"
    },
    {
        id: 5,
        image: product5,
        title: "Catidea",
        description: "Nhà Vệ Sinh Cho Mèo Catidea Nắp Trong Suốt",
        originalPrice: "250.000 ₫",
        salePrice: "230.000 ₫"
    },
    {
        id: 6,
        image: product6,
        title: "Cature",
        description: "Cát Vệ Sinh Cho Mèo Cature Soybean Clumping",
        originalPrice: "300.000 ₫",
        salePrice: "285.000 ₫"
    },
    {
        id: 7,
        image: product7,
        title: "Fancy Feast",
        description: "Pate Cho Mèo Fancy Feast Vị Gà Nướng",
        originalPrice: "35.000 ₫",
        salePrice: "32.000 ₫"
    },
    {
        id: 8,
        image: product8,
        title: "Snappy Tom",
        description: "Pate Cho Mèo Snappy Tom Vị Cá Ngừ & Gà",
        originalPrice: "40.000 ₫",
        salePrice: "37.000 ₫"
    },
    {
        id: 9,
        image: product9,
        title: "Petkit",
        description: "Máy Lọc Nước Tự Động Petkit",
        originalPrice: "900.000 ₫",
        salePrice: "850.000 ₫"
    },
    {
        id: 10,
        image: product10,
        title: "Petcity",
        description: "Chuồng Mèo Hai Tầng Petcity",
        originalPrice: "1.200.000 ₫",
        salePrice: "1.100.000 ₫"
    },
    {
        id: 11,
        image: product11,
        title: "LitterLocker",
        description: "Thùng Đựng Rác Vệ Sinh LitterLocker",
        originalPrice: "500.000 ₫",
        salePrice: "470.000 ₫"
    },
    {
        id: 12,
        image: product12,
        title: "GimCat",
        description: "Kem Bổ Sung Dinh Dưỡng Cho Mèo GimCat",
        originalPrice: "180.000 ₫",
        salePrice: "165.000 ₫"
    }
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
                            id={product.id}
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
