import { configureStore } from '@reduxjs/toolkit';
import shopReducer from '../Redux/Slice'; // Hamara slice import kar rahe hain
const store = configureStore({
    reducer: {
        shop: shopReducer,
    }
});
export default store
