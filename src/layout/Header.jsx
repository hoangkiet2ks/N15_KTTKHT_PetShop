
import AnnoucementBar from "../components/header/AnnoucementBar";
import HeaderBottom from "../components/header/HeaderBottom";
import HeaderTop from "../components/header/HeaderTop";
import "../css/header/Header.css"

const Header = () => {
    return (
        <>
            <div className="header">
                <HeaderTop />
                <HeaderBottom />
                <AnnoucementBar />
            </div>
        </>
    );
};

export default Header;