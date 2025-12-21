import type { Movie } from "../utils/moviesSlice";
import MovieCard from "./MovieCard";

export interface MovieListProps {
  title: string;
  movies: Movie[];
  showFade?: boolean;
}

function MovieListShimmer() {
  return (
    <section className="w-full px-6 sm:px-10 md:px-12 space-y-4 pt-10">
      <div className="h-6 w-48 rounded shimmer" />
      <div className="flex gap-4 overflow-hidden">
        {Array(8)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className="w-[130px] sm:w-[170px] h-[220px] sm:h-[250px] rounded-lg shimmer"
            />
          ))}
      </div>
    </section>
  );
}

function MovieList({ title, movies, showFade = true }: MovieListProps) {
  if (!movies || movies.length === 0) return <MovieListShimmer />;

  return (
    <section className="w-full">
      <h2 className="text-white text-lg sm:text-2xl md:text-3xl font-bold px-6 sm:px-10 md:px-12 mb-6">
        {title}
      </h2>

      <div className="relative px-6 sm:px-10 md:px-12">
        {showFade && (
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-black to-transparent z-20" />
        )}
        {showFade && (
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-black to-transparent z-20" />
        )}

        <div className="flex overflow-x-auto scrollbar-none">
          <div className="flex gap-4 sm:gap-5 md:gap-6">
            {movies.map((m) => (
              <MovieCard
                key={m.id}
                postarPath={m.poster_path}
                title={m.title}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieList;
