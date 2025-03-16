import { useState } from "react";
import { Button, Image, Container, Col } from "react-bootstrap";
import { ChevronUp, ChevronDown } from "lucide-react";
import "../../css/productDetail/imageCarousel.css";

const products = [
  {
    id: "3",
    product_name:
      "Thức Ăn Hạt Chay Cho Chó Hữu Cơ Natural Core - Gạo Lứt, Khoai Lang & Nhân Sâm",
    brand_name: "Natural Core",
    rating: 4.8,
    price: [88000, 270000, 1250000],
    discountPercentage: 10,
    images: [
      "https://paddy.vn/cdn/shop/files/thuc-an-cho-cho-con-huu-co-natural-core-puppy.png",
      "https://paddy.vn/cdn/shop/products/hat-huu-co-natural-core-puppy-vi-cuu-cho-cho-con-paddy-2.jpg",
      "https://paddy.vn/cdn/shop/products/hat-huu-co-natural-core-puppy-vi-cuu-cho-cho-con-paddy-3.jpg",
    ],
  },
];

export default function ImageCarousel() {
  const productImages = products[0].images; // Lấy danh sách ảnh từ sản phẩm
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleUp = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? productImages.length - 1 : prevIndex - 1
    );
  };

  const handleDown = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === productImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <Container className="d-flex gap-4 p-4">
      {/* Danh sách hình ảnh */}
      <Col xs={2} className="d-flex flex-column align-items-center">
        <Button variant="light" onClick={handleUp} className="mb-2">
          <ChevronUp size={24} />
        </Button>
        <div className="d-flex flex-column gap-2">
          {productImages.map((img, index) => (
            <Image
              key={index}
              src={img}
              alt={`Thumbnail ${index}`}
              className={`w-100 cursor-pointer ${
                index === currentIndex ? "border border-primary" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
              thumbnail
              style={{ border: "none" }}
            />
          ))}
        </div>
        <Button variant="light" onClick={handleDown} className="mt-2">
          <ChevronDown size={24} />
        </Button>
      </Col>
      {/* Hình ảnh lớn */}
      <Col
        xs={10}
        className="d-flex justify-content-center align-items-center img-container"
      >
        <Image
          src={productImages[currentIndex]}
          alt="Large preview"
          className="img-fluid rounded"
        />
      </Col>
    </Container>
  );
}
