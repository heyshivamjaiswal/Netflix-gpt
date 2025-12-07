import { IMG_CDN } from "../utils/constants";

interface MovieCardProps {
  postarPath: string | null | undefined;
}

function MovieCard({ postarPath }: MovieCardProps) {
   return (
    <div className="w-[170px] h-[250px] flex-shrink-0 overflow-hidden transition-transform duration-300 hover:scale-105">
      <img
        src={IMG_CDN + postarPath}
        alt="Movie poster"
        className="w-full h-full object-cover rounded-md transition-transform duration-300 hover:scale-110"
      />
    </div>
  );
}

export default MovieCard;