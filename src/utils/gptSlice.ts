import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";


type GptState = {
  showGptSearch: boolean;
  movieNames: string[];
}


const initialState: GptState  = {
  showGptSearch: false,
  movieNames: [],
}

const gptSlice = createSlice({
    name:'gpt',
    initialState,
    reducers:{
        toggleGptSearchView (state, action:PayloadAction<{showGptSearch: boolean}>){
            state.showGptSearch = action.payload.showGptSearch;
        },
        addGptMovieResult(state, action: PayloadAction<{movieNames: string[]}>){
         state.movieNames = action.payload.movieNames;

        }
    }
});

export const { toggleGptSearchView ,addGptMovieResult} = gptSlice.actions;
export const gptReducer = gptSlice.reducer;
 