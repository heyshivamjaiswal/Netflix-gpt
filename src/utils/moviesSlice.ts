import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { MovieType, MovieVideo } from "./type";

export interface Movie {
  id: number;
  title: string;
  poster_path?: string | null;
  overview: string;
}

interface MoviesState {
  nowPlayingMovies: Movie[] | null;
  trailerVideo: MovieVideo | null;
  popularMovies: MovieType[] | null;
  topRatedMovies: MovieType[] | null;
  trendingMovies: MovieType[] | null;
}

const initialState: MoviesState = {
  nowPlayingMovies: null,
  trailerVideo: null,
  popularMovies: null,
  topRatedMovies: null,
  trendingMovies: null,
};

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {
    addNowPlayingMovies: (state, action: PayloadAction<Movie[]>) => {
      state.nowPlayingMovies = action.payload;
    },
    addTrailerVideo: (state, action: PayloadAction<MovieVideo | null>) => {
      state.trailerVideo = action.payload;
    },
    addPopularMovies: (state, action: PayloadAction<MovieType[]>) => {
      state.popularMovies = action.payload;
    },

    addTopRatedMovies: (state, action: PayloadAction<MovieType[]>) => {
      state.topRatedMovies = action.payload;
    },
    addTrendingMovies: (state, action: PayloadAction<MovieType[]>) => {
      state.trendingMovies = action.payload;
    },
  },
});

export const {
  addNowPlayingMovies,
  addPopularMovies,
  addTopRatedMovies,
  addTrailerVideo,
  addTrendingMovies,
} = moviesSlice.actions;
export const movieReducer = moviesSlice.reducer;
