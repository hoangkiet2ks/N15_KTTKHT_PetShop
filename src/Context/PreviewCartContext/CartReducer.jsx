// const loadCartFromLocalStorage = () => {
//     const cart = localStorage.getItem('cart');
//     return cart ? JSON.parse(cart) : [];
// }

// const initialState = loadCartFromLocalStorage();

// const cartReducer = (state, action) => {
//     let newState;

//     switch (action.type) {
//         case "ADD_TO_CART":
//             const existingItem = state.find((item) => item.id === action.payload.id);
//             if (existingItem) {
//                 newState = state.map((item) =>
//                     item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
//                 );
//             } else {
//                 newState = [...state, { ...action.payload, quantity: 1 }];
//             }
//             break;

//         case "REMOVE_FROM_CART":
//             newState = state.filter((item) => item.id !== action.payload);
//             break;

//         case "INCREASE_QUANTITY":
//             newState = state.map((item) =>
//                 item.id === action.payload
//                     ? {
//                         ...item,
//                         quantity: item.quantity + 1,
//                         totalPrice: (item.quantity + 1) * item.unitPrice // Cập nhật giá tiền
//                     }
//                     : item
//             );
//             break;

//         case "DECREASE_QUANTITY":
//             newState = state.map((item) =>
//                 item.id === action.payload && item.quantity > 1 // Chỉ giảm nếu quantity > 1
//                     ? {
//                         ...item,
//                         quantity: item.quantity - 1,
//                         totalPrice: (item.quantity - 1) * item.unitPrice // Cập nhật giá tiền
//                     }
//                     : item
//             );
//             break;

//         default:
//             newState = state;
//     }

//     // Lưu giỏ hàng vào localStorage
//     localStorage.setItem('cart', JSON.stringify(newState));

//     // Log trạng thái giỏ hàng hiện tại
//     console.log("Current Cart:", newState);

//     return newState;
// };

// export { initialState };
// export default cartReducer;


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
                    item.id === action.payload.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1,
                            totalPrice: (item.quantity + 1) * item.salePrice // Cập nhật giá tiền
                        }
                        : item
                );
            } else {
                newState = [...state, {
                    ...action.payload,
                    quantity: 1,
                    totalPrice: action.payload.salePrice // Giá tiền ban đầu = salePrice * 1
                }];
            }
            break;

        case "REMOVE_FROM_CART":
            newState = state.filter((item) => item.id !== action.payload);
            break;

        case "INCREASE_QUANTITY":
            newState = state.map((item) =>
                item.id === action.payload
                    ? {
                        ...item,
                        quantity: item.quantity + 1,
                        totalPrice: (item.quantity + 1) * item.salePrice // Cập nhật giá tiền
                    }
                    : item
            );
            break;

        case "DECREASE_QUANTITY":
            newState = state.map((item) =>
                item.id === action.payload && item.quantity > 1 // Chỉ giảm nếu quantity > 1
                    ? {
                        ...item,
                        quantity: item.quantity - 1,
                        totalPrice: (item.quantity - 1) * item.salePrice // Cập nhật giá tiền
                    }
                    : item
            );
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
