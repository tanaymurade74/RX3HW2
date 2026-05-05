import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./TaskSlice"

const store = configureStore({
    reducer: taskReducer
})

export default store;

