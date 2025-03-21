// import { useState } from "react";
// import Product from "../components/homePage/products/Product";
// import { useProducts } from "../Context/PreviewCartContext/ProductProvider";
// import { Form } from "react-bootstrap";
// import "../css/FilterPage/FilterPage.css";

// const FilterPage = () => {
//     const { products } = useProducts();

//     return (
//         <div className="filter-page">
//             <div className="container">
//                 <h1 className="title-filter text-center"> {/* Căn giữa với lớp text-center */}
//                     Tất cả sản phẩm
//                 </h1>

//                 <div className="divider"></div> {/* Thanh ngang phân cách */}

// <div className="toolbar d-flex justify-content-end"> {/* Sử dụng flexbox */}
//     <Form.Select style={{ width: "80px", marginRight: "10px" }}>
//         <option value="10">10</option>
//         <option value="20">20</option>
//         <option value="50">50</option>
//         <option value="100">100</option>
//     </Form.Select>

//     <Form.Select style={{ width: "150px" }}>
//         <option value="default">Mặc định</option>
//         <option value="price_low">Giá thấp - cao</option>
//         <option value="price_high">Giá cao - thấp</option>
//     </Form.Select>
// </div>

//                 <div className="filter-collection">
//                     <ul className="productList-filter-collection">
//                         {
//                             products.map((item) => (
//                                 <li className="productItem-filter-collection" key={item.id}>
//                                     <Product item={item} />
//                                 </li>
//                             ))
//                         }
//                     </ul>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default FilterPage;

import { useState, useEffect } from "react";
import Product from "../components/homePage/products/Product";
import { useProducts } from "../Context/PreviewCartContext/ProductProvider";
import { Form } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import "../css/FilterPage/FilterPage.css";

const FilterPage = () => {
    const { products } = useProducts();
    const [filteredProducts, setFilteredProducts] = useState([]);
    const location = useLocation();

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const searchTerm = queryParams.get('search');

        if (searchTerm) {
            const results = products.filter(product =>
                product.productName.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredProducts(results);
        } else {
            setFilteredProducts(products);
        }
    }, [location.search, products]);

    return (
        <div className="filter-page">
            <div className="container">
                <h1 className="title-filter text-center">
                    Tất cả sản phẩm
                </h1>

                <div className="divider"></div>

                <div className="toolbar d-flex justify-content-end"> {/* Sử dụng flexbox */}
                    <Form.Select style={{ width: "80px", marginRight: "10px" }}>
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                    </Form.Select>

                    <Form.Select style={{ width: "150px" }}>
                        <option value="default">Mặc định</option>
                        <option value="price_low">Giá thấp - cao</option>
                        <option value="price_high">Giá cao - thấp</option>
                    </Form.Select>
                </div>

                <div className="filter-collection">
                    <ul className="productList-filter-collection">
                        {filteredProducts.map((item) => (
                            <li className="productItem-filter-collection" key={item.id}>
                                <Product item={item} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default FilterPage;