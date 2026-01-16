import { useRef } from "react";
import type { Movie } from "../utils/moviesSlice";
import MovieCard from "./MovieCard";

export interface MovieListProps {
  title: string;
  movies: Movie[];
  showFade?: boolean;
}

function MovieList({ title, movies, showFade = true }: MovieListProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);

  if (!movies || movies.length === 0) return null;

  const scroll = (dir: "left" | "right") => {
    if (!rowRef.current) return;
    const amount = dir === "left" ? -600 : 600;
    rowRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section className="w-full relative">
      <h2 className="text-white text-lg sm:text-2xl md:text-3xl font-bold px-6 sm:px-10 md:px-12 mb-6">
        {title}
      </h2>

      <div className="relative px-6 sm:px-10 md:px-12">
        {/* ⬅ Left */}
        <button
          onClick={() => scroll("left")}
          className="
            hidden md:flex
            absolute left-2 top-1/2 -translate-y-1/2 z-30
            w-10 h-10 rounded-full
            bg-black/60 text-white
            items-center justify-center
            hover:bg-black/90
          "
        >
          ←
        </button>

        {/* ➡ Right */}
        <button
          onClick={() => scroll("right")}
          className="
            hidden md:flex
            absolute right-2 top-1/2 -translate-y-1/2 z-30
            w-10 h-10 rounded-full
            bg-black/60 text-white
            items-center justify-center
            hover:bg-black/90
          "
        >
          →
        </button>

        {/* Fade */}
        {showFade && (
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-black to-transparent z-20" />
        )}
        {showFade && (
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-black to-transparent z-20" />
        )}

        {/* Row */}
        <div
          ref={rowRef}
          className="flex overflow-x-auto scrollbar-none overscroll-x-contain"
        >
          <div className="flex gap-4 sm:gap-5 md:gap-6">
            {movies.map((m) => (
              <MovieCard
                key={m.id}
                postarPath={m.poster_path}
                title={m.title}
                movieId={m.id}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieList;
