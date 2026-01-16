import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface VideoTitleProps {
  title: string;
  overview: string;
  movieId: number;
  trailerKey?: string | null;
}

function VideoTitle({ title, overview, movieId, trailerKey }: VideoTitleProps) {
  const navigate = useNavigate();
  const [showTrailer, setShowTrailer] = useState(false);

  return (
    <>
      <div
        className="
          max-w-2xl 
          flex flex-col
          gap-4 md:gap-5 
          relative top-40 md:top-20 lg:top-25
          drop-shadow-[0_18px_35px_rgba(0,0,0,0.9)]
        "
      >
        <h1 className="text-2xl md:text-3xl lg:text-4xl pt-10 font-extrabold leading-tight">
          {title}
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl">
          {overview}
        </p>

        <div className="flex flex-wrap gap-3 md:gap-4 pt-1">
          {/* ▶️ PLAY */}
          {trailerKey && (
            <button
              type="button"
              onClick={() => setShowTrailer(true)}
              className="
                bg-white/90 text-black  
                px-5 py-2 mt-2 md:mt-4
                rounded-lg font-semibold 
                hover:bg-white
                cursor-pointer
              "
            >
              ▶ Play
            </button>
          )}

          {/* ℹ️ MORE INFO */}
          <button
            type="button"
            onClick={() => navigate(`/browse/movie/${movieId}`)}
            className="
              bg-white/20 text-white  
              px-5 py-2 mt-2 md:mt-4
              rounded-lg font-semibold 
              hover:bg-white/30
              cursor-pointer
            "
          >
              More Info..
          </button>
        </div>
      </div>

      {/* 🎬 Trailer Modal */}
      {showTrailer && trailerKey && (
        <div className="fixed inset-0 z-[999] bg-black/80 flex items-center justify-center">
          <div className="relative w-[90%] max-w-4xl aspect-video">
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-10 right-0 text-white text-lg"
            >
              ✕ Close
            </button>

            <iframe
              className="w-full h-full rounded-xl"
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}

export default VideoTitle;
