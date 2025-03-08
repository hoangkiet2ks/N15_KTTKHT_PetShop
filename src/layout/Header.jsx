import { useState } from "react";
import HeaderTop from "../components/header/HeaderTop";
import Cart from "../components/previewCart/PreviewCart";
import HeaderBottom from "../components/header/HeaderBottom";
import AnnoucementBar from "../components/header/AnnoucementBar";
import "../css/header/Header.css"

const Header = () => {

    const [isCartOpen, setIsCartOpen] = useState(false);

    return (
        <>
            <div className="header">
                <HeaderTop onCartClick={() => setIsCartOpen(true)} />
                <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
                <HeaderBottom />
                <AnnoucementBar />
            </div>
        </>
    );
};

export default Header;