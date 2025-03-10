import { useState } from "react";
import { Button, Image, Container, Row, Col } from "react-bootstrap";
import { ChevronUp, ChevronDown } from "lucide-react";
import "../../css/productDetail/imageCarousel.css";

import img1 from "../../assets/img/cat/cat1.webp";
import img2 from "../../assets/img/cat/cat2.webp";
import img3 from "../../assets/img/cat/cat3.webp";

const images = [img1, img2, img3];

export default function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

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
      {/* Danh sách hình ảnh */}
      <Col xs={2} className="d-flex flex-column align-items-center">
        <Button variant="light" onClick={handleUp} className="mb-2">
          <ChevronUp size={24} />
        </Button>
        <div className="d-flex flex-column gap-2">
          {images.map((img, index) => (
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
        className="d-flex justify-content-center align-items-center img-container "
      >
        <Image
          src={images[currentIndex]}
          alt="Large preview"
          className="img-fluid rounded"
        />
      </Col>
    </Container>
  );
}
