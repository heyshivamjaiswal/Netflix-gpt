import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import MovieList from "./MovieList";
import Skeleton from "./Skeleton";

function GptMoviesSuggestion() {
  const { movieResults, movieNames, searchFor, loading, error } = useSelector(
    (store: RootState) => store.gpt
  );

  if (!searchFor) return null;
  if (error) return null;

  return (
    <div className="px-4 sm:px-8 md:px-12 pb-24 space-y-14">
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Results for{" "}
          <span className="text-white/70 font-medium">“{searchFor}”</span>
        </h1>
      </div>

      {/* Loading Skeleton */}
      {loading &&
        Array(3)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white/5 border border-white/10 p-8"
            >
              <Skeleton className="h-6 w-48 mb-8" />
              <div className="flex gap-5">
                {Array(8)
                  .fill(0)
                  .map((_, j) => (
                    <Skeleton
                      key={j}
                      className="w-[130px] sm:w-[170px] h-[220px] sm:h-[250px]"
                    />
                  ))}
              </div>
            </div>
          ))}

      {/* Real Results */}
      {!loading &&
        movieNames.map((movieName, index) => (
          <div
            key={movieName}
            className="
              rounded-2xl
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              shadow-[0_10px_40px_rgba(0,0,0,0.6)]
              py-10
            "
          >
            <MovieList
              title={movieName}
              movies={movieResults[index] || []}
              showFade={false}
            />
          </div>
        ))}
    </div>
  );
}

export default GptMoviesSuggestion;
