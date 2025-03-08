import KnowledgeList from "../components/homePage/knowledges/KnowledgeList";
import ProductList from "../components/homePage/products/ProductList";
import LocationList from "../components/homePage/locations/LocationList"
import "../css/homePage/HomePage.css";
import PromotionCarousel from "../components/homePage/carousel/PromotionCarousel";
import Collection from "../components/homePage/collection/Collection";
import BrandList from "../components/homePage/brands/BrandList";
import Cart from "../components/previewCart/PreviewCart";

const HomePage = () => {
    return (
        <>
            <div className="main-content">
                <PromotionCarousel />
                <Collection />
                <ProductList />
                <hr className="separator"></hr>

                <BrandList />

                <KnowledgeList />

                <div className="buydirectly">
                    <hr />
                    <h3>Mua Trực Tiếp Tại Cửa Hàng</h3>
                </div>

                <LocationList />

                <Cart />
            </div>
        </>
    );
};

export default HomePage;