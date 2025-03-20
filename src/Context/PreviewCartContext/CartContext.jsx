// import { createContext } from "react";

// const CartContext = createContext();

// export default CartContext;

import { createContext, useContext, useReducer } from "react";

// Tạo Context
export const CartContext = createContext();

// Reducer quản lý giỏ hàng
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItemIndex = state.findIndex(
        (item) =>
          item.id === action.payload.id &&
          item.size === action.payload.size &&
          item.flavor === action.payload.flavor &&
          item.type === action.payload.type
      );

      if (existingItemIndex !== -1) {
        return state.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      }

      return [...state, { ...action.payload }];
    }

    case "UPDATE_QUANTITY":
      return state.map((item) =>
        item.id === action.payload.id &&
        item.size === action.payload.size &&
        item.flavor === action.payload.flavor &&
        item.type === action.payload.type
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + action.payload.amount),
            } // Ngăn số lượng < 1
          : item
      );

    case "REMOVE_FROM_CART":
      return state.filter((item) => item.id !== action.payload);

    case "DELETE_ALL":
      return [];

    default:
      return state;
  }
};

// Provider cung cấp giỏ hàng cho toàn bộ ứng dụng
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

// Hook để sử dụng CartContext
export const useCart = () => useContext(CartContext);
