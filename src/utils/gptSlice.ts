import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type gptState = {
  showGptSearch: boolean;
}

const initialState: gptState = {
  showGptSearch: false,
}

const gptSlice = createSlice({
    name:'gpt',
    initialState,
    reducers:{
        toggleGptSearchView (state, action:PayloadAction<gptState>){
            state.showGptSearch = action.payload.showGptSearch;
        }
    }
});

export const { toggleGptSearchView} = gptSlice.actions;
export const gptReducer = gptSlice.reducer;
