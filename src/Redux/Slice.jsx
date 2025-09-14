import { createSlice } from '@reduxjs/toolkit';
import { products } from '../assets/assets';

const initialState = {
    products: products,
    deliver_fee: 10,
    currency: "$",
    search: "",       // 🔹 naya state
    showSearch: false // 🔹 naya state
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
        }
    }
});

export const { setProducts, setCurrency, setDeliveryFee, setSearch, setShowSearch } = shopSlice.actions;
export default shopSlice.reducer;
