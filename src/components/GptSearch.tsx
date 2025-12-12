import GptMoviesSuggestion from "./GptMoviesSuggestion";
import GptSearchBar from "./GptSearchBar";
import Header from "./Header";

function GptSearch() {
  return (
    <div className="relative min-h-screen bg-black">
          <Header />
          <div>
            <GptSearchBar />
            <GptMoviesSuggestion/>
          </div>
        </div>
  );
}

export default GptSearch;
