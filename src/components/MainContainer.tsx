import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";

function MainContainer() {
  const movies = useSelector((s: RootState) => s.movies.nowPlayingMovies);
  if (!movies) return null;

  const movie = movies[0];
  if (!movie?.id) return null;

   return (
    <div className="relative  z-10 w-full h-[90vh]">
      <VideoBackground movieId={movie.id} />
      


      <div className="relative md:pt-8 px-6 md:px-12">
        <VideoTitle title={movie.title} overview={movie.overview} />
      </div>
    </div>
  );
}

export default MainContainer

// // MainContainer.tsx
// import { useSelector } from "react-redux";
// import type { RootState } from "../utils/appStore";
// import VideoBackground from "./VideoBackground";
// import VideoTitle from "./VideoTitle";

// function MainContainer() {
//   const movies = useSelector((s: RootState) => s.movies.nowPlayingMovies);
//   if (!movies || movies.length === 0) return null;

//   const movie = movies[0];
//   if (!movie?.id) return null;

//    return (
//     <section
//       className="
//         relative
//         w-full
//         h-[85vh]
//         text-white
//         z-10
//       "
//     >
//       {/* fixed background video */}
//       <VideoBackground movieId={movie.id} />

//       {/* hero overlay */}
//       <div className="absolute inset-0 flex items-center">
//         <div className="px-6 md:px-16 mt-20 md:mt-24 max-w-2xl">
//           <VideoTitle title={movie.title} overview={movie.overview} />
//         </div>
//       </div>

//       {/* spacer at bottom so rows start below */}
//       <div className="absolute bottom-0 left-0 w-full h-24 md:h-32 lg:h-40" />
//     </section>
//   );

// }

// export default MainContainer;
