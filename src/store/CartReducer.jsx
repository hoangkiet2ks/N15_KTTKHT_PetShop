import { ADD_TO_CART, REMOVE_FROM_CART } from './constants';

const loadCartFromLocalStorage = () => {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

const initialState = loadCartFromLocalStorage();

const cartReducer = (state, action) => {
    let newState;

    switch (action.type) {
        case "ADD_TO_CART":
            const existingItem = state.find((item) => item.id === action.payload.id);
            if (existingItem) {
                newState = state.map((item) =>
                    item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                newState = [...state, { ...action.payload, quantity: 1 }];
            }
            break;

        case "REMOVE_FROM_CART":
            newState = state.filter((item) => item.id !== action.payload);
            break;

        default:
            newState = state;
    }

    // Lưu giỏ hàng vào localStorage
    localStorage.setItem('cart', JSON.stringify(newState));

    // Log trạng thái giỏ hàng hiện tại
    console.log("Current Cart:", newState);

    return newState;
};

export { initialState };
export default cartReducer;
