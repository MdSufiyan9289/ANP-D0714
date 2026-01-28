import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./slices/userSlice";
import jwtSlice from "./slices/jwtSlice";

export default configureStore({
    reducer:{
        jwt:jwtSlice.reducer,
        user:userSlice.reducer
    }
})