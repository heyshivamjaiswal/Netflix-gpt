import { useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import useMovieTrailer from "../hooks/useMovieTrailer";

function VideoBackground({ movieId }: { movieId: number }) {
  useMovieTrailer(movieId);
  const trailerVideo = useSelector((s: RootState) => s.movies.trailerVideo);
  if (!trailerVideo?.key) return null;

  return (
    <div className="fixed inset-0 w-screen h-[85vh] z-0 overflow-hidden pointer-events-none">

      {/* Fullscreen YouTube Video */}
      <iframe
        className="absolute inset-0 w-full h-[95vh] pointer-events-none scale-[1.4]"
        style={{ transformOrigin: "center" }}
        src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${trailerVideo.key}&modestbranding=1&rel=0`}
        allow="autoplay"
      />

      {/* Top Netflix Black Fade */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-black/90 to-transparent"></div>

      {/* Bottom Netflix Black Fade */}
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-black/90 to-transparent"></div>
       
       {/* LEFT Fade */}
<div className="absolute left-0 top-0 h-full w-[400px] 
 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none"></div>

{/* RIGHT Fade */}
<div className="absolute right-0 top-0 h-full w-[400px] 
  bg-gradient-to-l from-black/80 to-transparent pointer-events-none"></div>

    </div>

  );
}

export default VideoBackground;
