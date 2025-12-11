// import type { Movie } from "../utils/moviesSlice";
// import MovieCard from "./MovieCard";

// interface MovieListProps {
//   title: string;
//   movies: Movie[];
// }

// function MovieList({ title, movies }: MovieListProps) {
//   if (!movies) return null;

//   return (
//     <div className="w-full py-10 mb-14"> 
//       {/* Section Title */}
//       <h1 className="text-white text-3xl font-bold px-12 mb-8 tracking-wide">
//         {title}
//       </h1>

//       {/* Horizontal Scroll */}
//       <div className="flex overflow-x-auto overflow-y-hidden scrollbar-none px-12">
//         <div className="flex gap-6">
//           {movies.map((m) => (
//             <MovieCard key={m.id} postarPath={m.poster_path} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MovieList;

import type { Movie } from "../utils/moviesSlice";
import MovieCard from "./MovieCard";

interface MovieListProps {
  title: string;
  movies: Movie[];
}

function MovieList({ title, movies }: MovieListProps) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="w-full">
      <h2 className="relative z-30 text-white text- mt-2 sm:text-2xl md:text-3xl font-bold px-6 sm:px-10 md:px-12 mb-4 md:mb-5">
        {title}
      </h2>

      <div className="relative px-6 sm:px-10 md:px-12">
        {/* Left fade overlay */}
        <div
          className="
            pointer-events-none
            absolute left-0 top-0 bottom-0 w-10 sm:w-14
            bg-gradient-to-r from-black via-black/80 to-transparent
            z-20
          "
        />

        {/* Right fade overlay */}
        <div
          className="
            pointer-events-none
            absolute right-0 top-0 bottom-0 w-10 sm:w-14
            bg-gradient-to-l from-black via-black/80 to-transparent
            z-20
          "
        />

        {/* Row: place under fades (z-10) */}
        <div className="flex overflow-x-auto  scrollbar-none pr-4 sm:pr-8 z-10">
          <div className="flex gap-4 sm:gap-5 md:gap-6">
            {movies.map((m) => (
              <MovieCard key={m.id} postarPath={m.poster_path} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieList;
