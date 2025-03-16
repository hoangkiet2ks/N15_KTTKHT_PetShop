import { useState } from "react";
import AppContext from "./AppContext";

const AppProvider = ({ children }) => {

    const [isCartOpen, setIsCartOpen] = useState(false);

    function formatCurrency(number) {
        return number.toLocaleString("vi-VN") + " ₫";
    }

    return (
        <AppContext.Provider value={{ isCartOpen, setIsCartOpen, formatCurrency }}>
            {children}
        </AppContext.Provider>
    );
}

export default AppProvider;