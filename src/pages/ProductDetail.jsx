import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import ImageCarousel from "../components/productDetail/ImageCarousel";
import ProductInformation from "../components/productDetail/productInformation";
import ProductDescription from "../components/productDetail/productDescription";

const ProductDetail = () => {
  return (
    <div>
      <Container id="wrapper">
        <Row>
          <Col xs={7}>
            <ImageCarousel />
          </Col>
          <Col xs={5}>
            <ProductInformation />
          </Col>
        </Row>
        {/* Thêm một Row mới để tránh lỗi chồng chéo */}
        <Row>
          <Col>
            <ProductDescription />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ProductDetail;
