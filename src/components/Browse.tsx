import { useSelector } from "react-redux";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import GptSearch from "./GptSearch";
import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import type { RootState } from "../utils/appStore";
import usePopularMovies from "../hooks/usePopularMovies";
function Browse() {
  const showGptSearch = useSelector(
    (store: RootState) => store.gpt.showGptSearch
  );

  usePopularMovies();
  useNowPlayingMovies();

  return (
    <div className="min-h-screen 
     text-white">
      <Header />

      {showGptSearch ? (
        <GptSearch />
      ) : (
        <>
          <div className="relative">
          <MainContainer />
          <div className="bg-black">
          <SecondaryContainer />
          </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Browse;
