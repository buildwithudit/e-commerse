import { createSlice } from '@reduxjs/toolkit';
import { products } from '../assets/assets';
const initialState = {
    products: products,
    deliver_fee: 10,
    currency: "$",
    search: "",       // 
    showSearch: false,
    cartItems: {}
}
const shopSlice = createSlice({
    name: "shop",
    initialState,
    reducers: {
        setProducts: (state, action) => {
            state.products = action.payload;
        },
        setCurrency: (state, action) => {
            state.currency = action.payload;
        },
        setDeliveryFee: (state, action) => {
            state.deliver_fee = action.payload;
        },
        setSearch: (state, action) => {   // 🔹 naya reducer
            state.search = action.payload;
        },
        setShowSearch: (state, action) => {  // 🔹 naya reducer
            state.showSearch = action.payload;
        },
        setCartItems: (state, action) => {
            state.cartItems = action.payload
        },
        addToCart: (state, action) => {
            const { itemId, size } = action.payload
            if (!state.cartItems[itemId]) {
                state.cartItems[itemId] = {};
            }
            if (state.cartItems[itemId][size]) {
                state.cartItems[itemId][size] += 1
            }
            else {
                state.cartItems[itemId][size] = 1
            }
        },

    }
});


export const { setProducts, cartCount, setCurrency, addToCart, setCartItems, setDeliveryFee, setSearch, setShowSearch } = shopSlice.actions;
export default shopSlice.reducer;
export const selectCartCount = (state) => {
    let total = 0;
    for (const productId in state.shop.cartItems) {
        for (const size in state.shop.cartItems[productId]) {
            total += state.shop.cartItems[productId][size];
        }
    }
    return total;
};