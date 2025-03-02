import ProductList from "../components/homePage/ProductList";
import "../css/homePage/HomePage.css"

const HomePage = () => {
    return (
        <>
            <div className="main-content">
                <ProductList />
                <hr class="separator"></hr>
            </div>
        </>
    )
}

export default HomePage;