import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type GptState = {
  movieNames: string[];
  movieResults: any[][];
  searchFor: string;
  loading: boolean;
  error: string | null;
};

const initialState: GptState = {
  movieNames: [],
  movieResults: [],
  searchFor: "",
  loading: false,
  error: null,
};

const gptSlice = createSlice({
  name: "gpt",
  initialState,
  reducers: {
    startGptSearch(state, action: PayloadAction<{ searchFor: string }>) {
      state.loading = true;
      state.error = null;
      state.searchFor = action.payload.searchFor;
      state.movieNames = [];
      state.movieResults = [];
    },

    addGptMovieResult(
      state,
      action: PayloadAction<{
        movieResults: any[][];
        movieNames: string[];
      }>
    ) {
      state.movieNames = action.payload.movieNames;
      state.movieResults = action.payload.movieResults;
      state.loading = false;
      state.error = null;
    },

    setGptError(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },

    clearGpt(state) {
      state.movieNames = [];
      state.movieResults = [];
      state.searchFor = "";
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  startGptSearch,
  addGptMovieResult,
  setGptError,
  clearGpt,
} = gptSlice.actions;

export const gptReducer = gptSlice.reducer;
