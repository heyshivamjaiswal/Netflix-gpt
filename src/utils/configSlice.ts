import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

 
type configState = {
  lang: string;
}

const initialState: configState = {
  lang: "en",
}

const configSlice = createSlice({
  name: "config",
  initialState,
  reducers:{
    changeLanguage: (state, action: PayloadAction<configState>)=>{
        state.lang = action.payload.lang


    }
  }
});

export const {changeLanguage} = configSlice.actions;
export const configReducer = configSlice.reducer;