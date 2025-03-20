// import { useEffect, useReducer } from "react";
// import CartContext from "./CartContext";
// import cartReducer from "./CartReducer";
// import { initialState } from "./CartReducer";


// const CartProvider = ({ children }) => {
//     const [cart, dispatch] = useReducer(cartReducer, initialState);

//     useEffect(() => {
//         localStorage.setItem('cart', JSON.stringify(cart));
//     }, [cart]);

//     return (
//         <CartContext.Provider value={[cart, dispatch]}>
//             {children}
//         </CartContext.Provider>
//     );
// }

// export default CartProvider;
