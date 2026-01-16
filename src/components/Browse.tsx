import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import usePopularMovies from "../hooks/usePopularMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useTrendingMovies from "../hooks/useTrendingMovies";

function Browse() {
  usePopularMovies();
  useNowPlayingMovies();
  useTopRatedMovies();
  useTrendingMovies();

  return (
    <div className="min-h-screen text-white">
      <Header />

      <div className="relative">
        <MainContainer />
        <div className="bg-black">
          <SecondaryContainer />
        </div>
      </div>
    </div>
  );
}

export default Browse;
