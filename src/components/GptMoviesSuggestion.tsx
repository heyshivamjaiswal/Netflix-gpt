import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import MovieList from "./MovieList";

function GptMoviesSuggestion() {
  const { movieResults, movieNames, searchFor } = useSelector(
    (store: RootState) => store.gpt
  );
  if (!searchFor) return null;

  if (movieNames.length === 0 || movieResults.length === 0) return null;

  return (
    <div className=" min-h-screen pb-20 pt-8 px-5">
      <div
        className="
        relative
        w-75 
        pt-2
        mb-5
        h-12
        rounded-2xl
        overflow-hidden
        bg-white/10
        backdrop-blur-2xl
        border border-white/15
        shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
      >
        <h1 className="text-xl sm:text-2xl font-bold ml-5 mb-6">
          Result for: <span className="text-red-500">{searchFor}</span>
        </h1>
      </div>
      <div className="space-y-12">
        {movieNames.map((movieName, index) => (
          <div
            key={movieName}
            className="
        relative
        w-full 
        rounded-2xl
        overflow-hidden
        bg-white/10
        backdrop-blur-2xl
        border border-white/15
        shadow-[0_10px_40px_rgba(0,0,0,0.6)]
      "
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/30 pointer-events-none" />
            <div className="relative z-10 py-8">
              <MovieList
                title={movieName}
                movies={movieResults[index] || []}
                showFade={false}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GptMoviesSuggestion;
