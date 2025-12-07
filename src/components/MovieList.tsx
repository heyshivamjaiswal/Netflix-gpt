import type { Movie } from "../utils/moviesSlice";
import MovieCard from "./MovieCard";

interface MovieListProps {
  title: string;
  movies: Movie[];
}

function MovieList({ title, movies }: MovieListProps) {
  if (!movies) return null;
return (
    <div className="w-full bg-black py-6">
      {/* Section Title */}
      <h1 className="text-white text-3xl font-extrabold mb-4 px-8 tracking-wide">
        {title}
      </h1>

      {/* Horizontal Scroll */}
      <div className="flex overflow-x-auto overflow-y-hidden scrollbar-none px-8">
        <div className="flex gap-6">
          {movies.map((m) => (
            <MovieCard key={m.id} postarPath={m.poster_path} />
          ))}
        </div>
      </div>
    </div>
  );
}


export default MovieList;
