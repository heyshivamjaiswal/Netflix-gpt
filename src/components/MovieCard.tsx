import { IMG_CDN } from "../utils/constants";

interface MovieCardProps {
  postarPath?: string | null | undefined;
  title: string;
}

function MovieCard({ postarPath, title }: MovieCardProps) {
  if (!postarPath) return null;
  return (
    <div className=" relative w-[130px] sm:w-[170px] h-[220px] sm:h-[250px] shrink- scrollbar-none rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:-translate-y-1">
      <img
        src={IMG_CDN + postarPath}
        alt="Movie poster"
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 block"
        draggable={false}
        title={title}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

export default MovieCard;
