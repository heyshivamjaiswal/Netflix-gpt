import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { API_OPTIONS, IMG_CDN } from "../utils/constants";

function MovieDetails() {
  const { movieId } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<any>(null);
  const [trailer, setTrailer] = useState<any>(null);
  const [cast, setCast] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      try {
        setLoading(true);

        const [movieRes, videoRes, creditsRes] = await Promise.all([
          fetch(`https://api.themoviedb.org/3/movie/${movieId}`, API_OPTIONS),
          fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos`, API_OPTIONS),
          fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits`, API_OPTIONS),
        ]);

        const movieJson = await movieRes.json();
        const videoJson = await videoRes.json();
        const creditsJson = await creditsRes.json();

        setMovie(movieJson);

        const trailerVideo = videoJson.results?.find(
          (v: any) => v.type === "Trailer" && v.site === "YouTube"
        );

        setTrailer(trailerVideo || null);
        setCast(creditsJson.cast || []);
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, [movieId]);

  if (loading) {
    return <div className="min-h-screen bg-black text-white pt-24 px-10">Loading...</div>;
  }

  if (!movie) return null;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-6 left-6 z-50 bg-black/60 backdrop-blur px-4 py-2 rounded-lg hover:bg-black"
      >
        ← Back
      </button>

      {/* HERO */}
      <div
        className="relative min-h-[75vh] bg-cover bg-center"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url(${IMG_CDN + movie.backdrop_path})`
            : "linear-gradient(to bottom, #000, #000)",
        }}
      >
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />

        <div className="relative z-10 min-h-[75vh] flex flex-col md:flex-row items-start md:items-end p-6 md:p-12 gap-8">
          {/* Poster */}
          <img
            src={IMG_CDN + movie.poster_path}
            className="
              w-40 sm:w-52 md:w-60
              rounded-2xl
              shadow-[0_30px_80px_rgba(0,0,0,0.9)]
              ring-2 ring-white/10
            "
          />

          {/* Info */}
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
              {movie.title}
            </h1>

            <p className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed mb-5">
              {movie.overview}
            </p>

            <div className="flex flex-wrap gap-5 text-sm text-gray-200">
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
              <span>🗓 {movie.release_date}</span>
              <span>⏱ {movie.runtime} min</span>
            </div>
          </div>
        </div>
      </div>

      {/* TRAILER */}
      <div className="px-4 md:px-12 py-10">
        <h2 className="text-xl md:text-2xl font-bold mb-6">🎬 Trailer</h2>

        {trailer ? (
          <div className="aspect-video max-w-5xl rounded-xl overflow-hidden shadow-2xl">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${trailer.key}`}
              allowFullScreen
            />
          </div>
        ) : (
          <p className="text-gray-400">No trailer available.</p>
        )}
      </div>

      {/* CAST */}
      <div className="px-4 md:px-12 py-10">
        <h2 className="text-xl md:text-2xl font-bold mb-6">👥 Top Billed Cast</h2>

        <div className="flex gap-5 overflow-x-auto pb-4">
          {cast.slice(0, 15).map((c: any) => (
            <div key={c.id} className="w-28 md:w-36 shrink-0">
              {c.profile_path ? (
                <img
                  src={IMG_CDN + c.profile_path}
                  className="w-full h-40 md:h-48 object-cover rounded-xl mb-2"
                />
              ) : (
                <div className="w-full h-40 md:h-48 bg-gray-800 rounded-xl mb-2 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}
              <p className="text-sm font-semibold">{c.name}</p>
              <p className="text-xs text-gray-400">{c.character}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
