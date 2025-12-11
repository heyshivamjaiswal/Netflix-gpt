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
    <div className="relative z-20  -mt-16 sm:-mt-20 md:-mt-24 lg:-mt-28 pb-16">
      {/* only this wrapper is black — that creates the black strip behind rows */}
        <div className="relative pt-4 md:pt-6 w-full overflow-x-hidden space-y-10 md:space-y-14">
          <MovieList title="Now Playing" movies={movies.nowPlayingMovies || []} />
          <MovieList title="Popular" movies={movies.nowPlayingMovies || []} />
          <MovieList title="Top Rated" movies={movies.nowPlayingMovies || []} />
          <MovieList title="Trending" movies={movies.nowPlayingMovies || []} />
        </div>
      </div>
  );
}
export default SecondaryContainer;
