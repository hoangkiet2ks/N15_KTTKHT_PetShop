import { useState } from "react";
import { useParams } from "react-router-dom";
import { useProducts } from "../../Context/PreviewCartContext/ProductProvider";
import { Container, Image, Button, Col } from "react-bootstrap";
import { ChevronUp, ChevronDown } from "lucide-react";
import "../../css/productDetail/imageCarousel.css";

const ImageCarousel = () => {
  const { id } = useParams(); // Lấy ID sản phẩm từ URL
  const { products } = useProducts(); // Lấy danh sách sản phẩm từ context
  const product = products.find((item) => item.id.toString() === id); // Tìm sản phẩm theo ID

  if (!product || !product.images || product.images.length === 0) {
    return <h2 className="text-center mt-5">Không có hình ảnh hiển thị!</h2>;
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const images = product.images;

  const handleUp = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleDown = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <Container className="d-flex gap-4 p-4">
      <Col xs={2} className="d-flex flex-column align-items-center">
        <Button variant="light" onClick={handleUp} className="mb-2">
          <ChevronUp size={24} />
        </Button>
        <div className="d-flex flex-column gap-2">
          {images.map((img, index) => (
            <Image
              key={index}
              src={img || "fallback-image.jpg"}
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
      <Col
        xs={10}
        className="d-flex justify-content-center align-items-center img-container"
      >
        {images[currentIndex] ? (
          <Image
            src={images[currentIndex]}
            alt="Large preview"
            className="img-fluid rounded"
          />
        ) : (
          <h2 className="text-center">Không có hình ảnh hiển thị!</h2>
        )}
      </Col>
    </Container>
  );
};

export default ImageCarousel;
