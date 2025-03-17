import { useState, useEffect } from "react";
import axios from "axios";
import { Form } from "react-bootstrap";
import "./Product.scss";
import ProductItem from "./ProductItem";
import { useLocation, useParams } from "react-router-dom";
import { collectionData } from "../homePage/collection/Collection";

export default function ProductListPage() {
  const { slug } = useParams();
  const location = useLocation();
  const categoryFromUrl =
    collectionData.find((item) => item.slug === slug)?.name ||
    location.state?.categoryName;

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedSort, setSelectedSort] = useState("popular");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedProductType, setSelectedProductType] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [brands, setBrands] = useState([]);
  const [types, setTypes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3003/product")
      .then((response) => {
        let filtered = slug
          ? response.data.filter((item) => item.category === categoryFromUrl)
          : response.data;

        setProducts(filtered);
        setFilteredProducts(filtered);

        if (filtered.length > 0) {
          const prices = filtered.map((p) => p.price[0]);
          const max = Math.max(...prices);
          setPriceRange([0, max]);
          setMaxPrice(max);
        }

        setBrands([...new Set(filtered.map((item) => item.brandName))]);
        setTypes([...new Set(filtered.map((item) => item.productType))]);
      })
      .catch((error) => console.error("Lỗi tải sản phẩm:", error));
  }, [categoryFromUrl]);

  useEffect(() => {
    let filtered = products;

    if (selectedBrands.length > 0) {
      filtered = filtered.filter((item) =>
        selectedBrands.includes(item.brandName)
      );
    }

    if (selectedProductType.length > 0) {
      filtered = filtered.filter((item) =>
        selectedProductType.includes(item.productType)
      );
    }

    filtered = filtered.filter(
      (item) => item.price[0] >= priceRange[0] && item.price[0] <= priceRange[1]
    );

    if (selectedSort === "price_low") {
      filtered.sort((a, b) => a.price[0] - b.price[0]);
    } else if (selectedSort === "price_high") {
      filtered.sort((a, b) => b.price[0] - a.price[0]);
    }

    setFilteredProducts(filtered);
  }, [products, selectedBrands, selectedProductType, priceRange, selectedSort]);

  return (
    <div className="container mt-4">
      <h2 className="text-center">
        {products.length > 0 ? products[0].category : ""}
      </h2>
      <hr />
      <div className="d-flex gap-3">
        <div
          className="me-3 p-3 bg-light rounded"
          style={{ width: "20%", minHeight: "800px" }}
        >
          <div className="mb-4">
            <h5 className="mb-4">Thương hiệu</h5>
            {brands.map((brand, index) => (
              <Form.Check
                key={brand}
                type="checkbox"
                id={`brand-${index}`}
                label={brand}
                checked={selectedBrands.includes(brand)}
                onChange={() =>
                  setSelectedBrands((prev) =>
                    prev.includes(brand)
                      ? prev.filter((b) => b !== brand)
                      : [...prev, brand]
                  )
                }
              />
            ))}
          </div>
          <div className="mb-4">
            <h5 className="mb-4">Loại sản phẩm</h5>
            {types.map((type, index) => (
              <Form.Check
                key={type}
                type="checkbox"
                id={`type-${index}`}
                label={type}
                checked={selectedProductType.includes(type)}
                onChange={() =>
                  setSelectedProductType((prev) =>
                    prev.includes(type)
                      ? prev.filter((b) => b !== type)
                      : [...prev, type]
                  )
                }
              />
            ))}
          </div>
          <div className="mb-4">
            <h5 className="mb-4">Khoảng giá</h5>
            <div className="d-flex gap-2 align-items-center">
              <Form.Control
                type="number"
                name="min"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              />
              <span>-</span>
              <Form.Control
                type="number"
                name="max"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                max={maxPrice}
              />
            </div>
          </div>
        </div>
        <div className="flex-grow-1" style={{ width: "70%" }}>
          <div className="d-flex justify-content-end align-items-center mb-3">
            <div className="d-flex align-items-center gap-2">
              <div className="w-100 fw-bold">Sắp xếp theo</div>
              <Form.Select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
              >
                <option value="popular">Bình thường</option>
                <option value="price_low">Giá thấp - cao</option>
                <option value="price_high">Giá cao - thấp</option>
              </Form.Select>
            </div>
          </div>

          <div className="product">
            {filteredProducts.map((item) => (
              <ProductItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
