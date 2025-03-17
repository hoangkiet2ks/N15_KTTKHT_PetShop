import { useState } from "react";
import AppContext from "./AppContext";

const AppProvider = ({ children }) => {

    const [isCartOpen, setIsCartOpen] = useState(false);

    function formatCurrency(number) {
        if (typeof number !== "number" || isNaN(number)) {
            return "0 ₫"; // Giá trị mặc định khi không hợp lệ
        }
        return number.toLocaleString("vi-VN") + " ₫";
    }


    return (
        <AppContext.Provider value={{ isCartOpen, setIsCartOpen, formatCurrency }}>
            {children}
        </AppContext.Provider>
    );
}

export default AppProvider;