import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";


type GptState = {
  showGptSearch: boolean;
  movieNames: string[];
  movieResults: any[][],
  searchFor: string,
  
}


const initialState: GptState  = {
  showGptSearch: false,
  movieNames: [],
  movieResults: [],
  searchFor: '',
 
}

const gptSlice = createSlice({
    name:'gpt',
    initialState,
    reducers:{
        toggleGptSearchView (state, action:PayloadAction<{showGptSearch: boolean}>){
            state.showGptSearch = action.payload.showGptSearch;
        },
        addGptMovieResult(state, action: PayloadAction<{movieResults: any[][], movieNames: string[] ,searchFor:string }>){
      state.movieNames = action.payload.movieNames;
      state.movieResults = action.payload.movieResults;
      state.searchFor = action.payload.searchFor;
     

        }
    }
});

export const { toggleGptSearchView ,addGptMovieResult } = gptSlice.actions;
export const gptReducer = gptSlice.reducer;
 