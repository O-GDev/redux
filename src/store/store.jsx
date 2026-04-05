import { configureStore } from "@reduxjs/toolkit";
import counterReducer from '../slice/counteSlice'


export const store = configureStore({
    reducer:{
        counter: counterReducer,
    }
})