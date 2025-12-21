import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import MovieList from "./MovieList";

function SecondaryShimmer() {
  return (
    <div className="relative z-20 -mt-16 pb-16 space-y-14">
      {Array(4)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="px-6 sm:px-10 md:px-12">
            <div className="h-6 w-48 rounded shimmer mb-4" />
            <div className="flex gap-4">
              {Array(8)
                .fill(0)
                .map((_, j) => (
                  <div
                    key={j}
                    className="w-[130px] h-[220px] rounded-lg shimmer"
                  />
                ))}
            </div>
          </div>
        ))}
    </div>
  );
}

function SecondaryContainer() {
  const { nowPlayingMovies, popularMovies, topRatedMovies, trendingMovies } =
    useSelector((store: RootState) => store.movies);

  if (!nowPlayingMovies) return <SecondaryShimmer />;

  const nowPlaying = nowPlayingMovies ?? [];
  const popular = popularMovies ?? [];
  const topRated = topRatedMovies ?? [];
  const trending = trendingMovies ?? [];

  const nowPlayingIds = new Set(nowPlaying.map((m) => m.id));

  const popularFiltered = popular.filter((m) => !nowPlayingIds.has(m.id));

  const popularIds = new Set(popularFiltered.map((m) => m.id));

  const topRatedFiltered = topRated.filter(
    (m) => !nowPlayingIds.has(m.id) && !popularIds.has(m.id)
  );

  return (
    <div className="relative z-20 -mt-16 pb-16 space-y-14">
      <MovieList title="Now Playing" movies={nowPlaying} />
      <MovieList title="Popular" movies={popularFiltered} />
      <MovieList title="Top Rated" movies={topRatedFiltered} />
      <MovieList title="Trending" movies={trending} />
    </div>
  );
}

export default SecondaryContainer;
