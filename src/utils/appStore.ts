import { configureStore } from "@reduxjs/toolkit";
import { userReducer } from "../utils/userSlice"
import {movieReducer} from "./moviesSlice"
import { gptReducer } from "./gptSlice";
import { configReducer } from "./configSlice";


export const appStore = configureStore({
    reducer:{
        user: userReducer,
        movies: movieReducer,
        gpt: gptReducer,
        config: configReducer
    },
})

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;