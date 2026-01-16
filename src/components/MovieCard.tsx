import { IMG_CDN } from "../utils/constants";
import { useNavigate } from "react-router-dom";

interface MovieCardProps {
  postarPath?: string | null | undefined;
  title: string;
  movieId: number;
}

function MovieCard({ postarPath, title, movieId }: MovieCardProps) {
  const navigate = useNavigate();

  if (!postarPath) return null;

  return (
    <div
      onClick={() => navigate(`/browse/movie/${movieId}`)}
      className="
        relative
        w-[110px] 
        sm:w-[140px] 
        md:w-[170px] 
        h-[170px] 
        sm:h-[210px] 
        md:h-[250px]
        shrink-0
        rounded-lg
        overflow-hidden
        cursor-pointer
        transition-transform
        duration-300
        hover:scale-105
        hover:-translate-y-1
      "
    >
      <img
        src={IMG_CDN + postarPath}
        alt="Movie poster"
        className="w-full h-full object-cover"
        draggable={false}
        title={title}
      />
    </div>
  );
}

export default MovieCard;
