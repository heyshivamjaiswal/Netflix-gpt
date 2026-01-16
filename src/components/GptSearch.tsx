import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import Header from "./Header";
import GptSearchBar from "./GptSearchBar";
import GptMoviesSuggestion from "./GptMoviesSuggestion";

function GptSearch() {
  const { error } = useSelector((store: RootState) => store.gpt);

  return (
    <div className="relative bg-[#0b0f14] text-white min-h-[100dvh] overflow-x-hidden">
      <Header />

      {/* Hero Search */}
      <div className="flex flex-col items-center pt-24 md:pt-32 pb-10 px-4">
        <div className="w-full max-w-xl sm:max-w-2xl p-6 sm:p-8 md:p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center mb-2">
            Movie Recommendation
          </h1>
          <p className="text-center text-gray-400 text-sm sm:text-base mb-6">
            Describe what you want to watch. We’ll find something you’ll like.
          </p>

          <GptSearchBar />

          {error && (
            <div className="mt-5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-center text-sm">
              {error}
            </div>
          )}
        </div>
      </div>

      <GptMoviesSuggestion />
    </div>
  );
}

export default GptSearch;
