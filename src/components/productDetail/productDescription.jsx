import { useState } from "react";
import { useParams } from "react-router-dom";

import { useProducts } from "../../Context/PreviewCartContext/ProductProvider";
import { Container, Button } from "react-bootstrap";
import "../../css/productDetail/productDescription.css";

const ProductDescription = () => {
  const { id } = useParams(); // Lấy ID từ URL
  const { products } = useProducts(); // Lấy danh sách sản phẩm từ context
  const product = products.find((item) => item.id.toString() === id); // Tìm sản phẩm theo ID

  if (!product) {
    return <h2 className="text-center mt-5">Sản phẩm không tồn tại!</h2>;
  }

  const [expanded, setExpanded] = useState(false);
  const handleToggle = () => setExpanded(!expanded);

  return (
    <Container
      style={{ marginBottom: "100px" }}
      className="product_description_tab"
    >
      <h4>{product.descriptions[0].title}</h4>
      <div>
        <p style={{ textAlign: "center" }}>
          <b>{product.product_name}</b>
        </p>
        <p>
          <b>Thương hiệu:</b> {product.brand_name}
        </p>

        <div
          className={`content-container ${expanded ? "expanded" : "collapsed"}`}
        >
          {product.descriptions.map((desc, index) => (
            <div key={index}>
              <p>
                <b>{desc.title}:</b>
              </p>
              {Array.isArray(desc.content) ? (
                <ul>
                  {desc.content.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{desc.content}</p>
              )}
            </div>
          ))}
          <p>
            <a href="https://paddy.vn/">Xem thêm sản phẩm tại Paddy.vn</a>
          </p>
        </div>

        <Button className="read-more-btn" onClick={handleToggle}>
          {expanded ? "Thu Gọn" : "Đọc Thêm"}
        </Button>
      </div>
    </Container>
  );
};

export default ProductDescription;
