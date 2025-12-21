import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";

function MainContainer() {
  const movies = useSelector(
    (store: RootState) => store.movies.nowPlayingMovies
  );
  if (!movies) return null;

  const movie = movies[0];
  if (!movie?.id) return null;

  return (
    <div className="relative  z-10 w-full h-[90vh]">
      <VideoBackground movieId={movie.id} />

      <div className="relative md:pt-8 px-6 md:px-12">
        <VideoTitle title={movie.title} overview={movie.overview} />
      </div>
    </div>
  );
}

export default MainContainer;
