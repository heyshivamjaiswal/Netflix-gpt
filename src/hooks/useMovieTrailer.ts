// useMovieTrailer.ts
import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { addTrailerVideo } from "../utils/moviesSlice";
import { useDispatch } from "react-redux";
import type { MovieVideoResponse } from "../utils/type";

const useMovieTrailer = (movieId: number | null | undefined) => {
  const dispatch = useDispatch();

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

    getMovieVideo();
  }, [movieId, dispatch]);
};

export default useMovieTrailer;
