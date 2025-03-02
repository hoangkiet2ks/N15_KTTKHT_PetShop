import KnowledgeList from "../components/homePage/knowledges/KnowledgeList";
import ProductList from "../components/homePage/products/ProductList";
import LocationList from "../components/homePage/locations/LocationList"
import "../css/homePage/HomePage.css";

const HomePage = () => {
    return (
        <>
            <div className="main-content">
                <ProductList />
                <hr className="separator"></hr>

                <KnowledgeList />

                <div className="buydirectly">
                    <hr />
                    <h3>Mua Trực Tiếp Tại Cửa Hàng</h3>
                </div>

                <LocationList />
            </div>
        </>
    );
};

export default HomePage;