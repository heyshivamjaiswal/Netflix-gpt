import { configureStore } from "@reduxjs/toolkit";
import { userReducer } from "../utils/userSlice"
import {movieReducer} from "./moviesSlice"


export const appStore = configureStore({
    reducer:{
        user: userReducer,
        movies: movieReducer,
    },
})

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;