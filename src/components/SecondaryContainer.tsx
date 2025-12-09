// import { useSelector } from "react-redux";
// import type { RootState } from "../utils/appStore";
// import MovieList from "./MovieList";

// function SecondaryContainer() {
//   const movies = useSelector((s: RootState) => s.movies);

// return (
//     <div className="bg-black">
//       <div className="pt-8 relative z-20 -mt-40 md:-mt-56  w-full h-full overflow-x-hidden">
//         <MovieList title="Now Playing" movies={movies.nowPlayingMovies || []} />
//         <MovieList title="Popular" movies={movies.nowPlayingMovies|| []} />
//         <MovieList title="Top Rated" movies={movies.nowPlayingMovies || []} />
//         <MovieList title="Trending" movies={movies.nowPlayingMovies|| []} />
//       </div>
//     </div>
//   );
// }

// export default SecondaryContainer;


// SecondaryContainer.tsx
import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import MovieList from "./MovieList";

function SecondaryContainer() {
  const movies = useSelector((s: RootState) => s.movies);

  return (
    <section className="relative z-30 bg-linear-to-b from-transparent via-black/90 to-black">
      <div
        className="
          relative
          -mt-24 sm:-mt-32 md:-mt-40 lg:-mt-48
          pt-12 md:pt-16
          w-full
          overflow-x-hidden
          space-y-14 md:space-y-20
        "
      >
        <MovieList title="Now Playing" movies={movies.nowPlayingMovies || []} />
        <MovieList title="Popular" movies={movies.nowPlayingMovies || []} />
        <MovieList title="Top Rated" movies={movies.nowPlayingMovies || []} />
        <MovieList title="Trending" movies={movies.nowPlayingMovies || []} />
      </div>
    </section>
  );
}

export default SecondaryContainer;
