import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import Header from "./Header";
import GptSearchBar from "./GptSearchBar";
import GptMoviesSuggestion from "./GptMoviesSuggestion";
import FullPageLoader from "./LoadingScreen";

function GptSearch() {
  const { searchFor, movieNames } = useSelector(
    (store: RootState) => store.gpt
  );

  if (searchFor && movieNames.length === 0) {
    return <FullPageLoader />;
  }

  return (
    <div className="relative min-h-screen bg-neutral-800">
      <Header />
      <GptSearchBar />
      <GptMoviesSuggestion />
    </div>
  );
}

export default GptSearch;
