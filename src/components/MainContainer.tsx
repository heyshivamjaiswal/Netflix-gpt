import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";

function MainContainer() {
  const movies = useSelector((s: RootState) => s.movies.nowPlayingMovies);
  if (!movies) return null;

  const movie = movies[0];
  if (!movie?.id) return null;

   return (
    <div className="relative w-full h-[85vh]">
      <VideoBackground movieId={movie.id} />
      <VideoTitle title={movie.title} overview={movie.overview} />

      {/* Spacing for rows */}
      <div className="h-16"></div>
    </div>
  );
}

export default MainContainer;

