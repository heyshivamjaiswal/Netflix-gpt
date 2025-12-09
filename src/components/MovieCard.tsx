// import { IMG_CDN } from "../utils/constants";

// interface MovieCardProps {
//   postarPath: string | null | undefined;
// }

// function MovieCard({ postarPath }: MovieCardProps) {
//    return (
//     <div className="w-[170px] h-[250px] shrink-0 overflow-hidden transition-transform duration-300 hover:scale-105">
//       <img
//         src={IMG_CDN + postarPath}
//         alt="Movie poster"
//         className="w-full h-full object-cover rounded-md transition-transform duration-300 hover:scale-110"
//       />
//     </div>
//   );
// }

// export default MovieCard;

// MovieCard.tsx
// MovieCard.tsx
// MovieCard.tsx
import { IMG_CDN } from "../utils/constants";

interface MovieCardProps {
  postarPath: string | null | undefined;
}

function MovieCard({ postarPath }: MovieCardProps) {
  return (
    <div
      className="
        group relative
        w-[150px] sm:w-[170px]
        h-[220px] sm:h-[250px]
        shrink-0
        rounded-lg
        overflow-hidden
        transition-transform duration-300
        hover:scale-105 hover:-translate-y-1
      "
    >
      <img
        src={IMG_CDN + postarPath}
        alt="Movie poster"
        className="
          w-full h-full object-cover
          transition-transform duration-300
          group-hover:scale-110
        "
      />

      <div
        className="
          pointer-events-none
          absolute inset-0
          bg-linear-to-t from-black/80 via-transparent to-transparent
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
        "
      />
    </div>
  );
}

export default MovieCard;
