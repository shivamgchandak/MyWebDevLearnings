import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./Slices/CartSlice"; // Import the default export

export const store = configureStore({
  reducer: {
    cart: cartReducer, // Use the reducer function here
  },
});
