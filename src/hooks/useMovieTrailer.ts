// useMovieTrailer.ts
import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useDispatch, useSelector } from "react-redux";
import type { MovieVideoResponse } from "../utils/type";
import type { RootState } from "../utils/appStore";

const useMovieTrailer = (movieId: number | null | undefined) => {
  const dispatch = useDispatch();
  
const trailerVideo = useSelector((store:RootState)=>store.movies.trailerVideo);

  useEffect(() => {
    if (!movieId) return; // Safe guard

    const getMovieVideo = async () => {
      const data = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
        API_OPTIONS
      );
      const json: MovieVideoResponse = await data.json();

      const trailer =
        json.results?.find((v) => v.type === "Trailer") || json.results?.[0];

      dispatch(addTrailerVideo(trailer ?? null));
    };

    !trailerVideo && getMovieVideo();
  }, []);
};

export default useMovieTrailer;
