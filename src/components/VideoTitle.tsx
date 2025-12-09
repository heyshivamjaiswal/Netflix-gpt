// interface videoTitleProps {
//   title: string;
//   overview: string;
// }

// function VideoTitle({ title, overview }: videoTitleProps) {
//   return (
//     <div className="absolute flex flex-col left-5 top-[30%]  gap-5 py-6
//     max-w-[40%]
//     rounded-r-2xl
// ">
//   <h1 className="text-5xl font-extrabold text-white">{title}</h1>
//   <p className="text-lg text-gray-200 mt-4">{overview}</p>

// <div className="flex gap-4 mt-6">

//   {/* Play Button */}
//   <button
//     className="flex items-center gap-3 
//                bg-white text-black 
//                px-4 py-8 
//                rounded-md font-bold text-lg
//                shadow-[0_6px_18px_rgba(0,0,0,0.35)]
//                hover:bg-[#e6e6e6] transition-all duration-200
//                leading-normal"
//     type="button"
//   > 
//   <div className="flex justify-between align-middle w-20 h-8">
//     <svg className="w-8 h-8 shrink-0" fill="currentColor" viewBox="0 0 24 24">
//       <path d="M8 5v14l11-7z" />
//     </svg>

//     <span>Play</span>
//     </div>
//   </button>

//   {/* More Info Button */}
//   <button
//     className="flex items-center gap-3 
//                bg-[rgba(109,109,110,0.7)] text-white 
//                px-8 py-3 
//                rounded-md font-bold text-lg
//                backdrop-blur-sm
//                shadow-[0_6px_18px_rgba(0,0,0,0.35)]
//                hover:bg-[rgba(109,109,110,0.55)] transition-all duration-200
//                leading-normal"
//     type="button"
//   >
//     <svg className="w-6 h-6 shrink-0" fill="currentColor" viewBox="0 0 24 24">
//       <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
//     </svg>

//     <span>More Info</span>
//   </button>

// </div>

// </div>
//   );
// }

// VideoTitle.tsx
interface VideoTitleProps {
  title: string;
  overview: string;
}

function VideoTitle({ title, overview }: VideoTitleProps) {
  console.log("VIDEO TITLE RENDERED");

  return (
    <div
      className="
        max-w-2xl 
        flex flex-col
        gap-4 md:gap-5
        drop-shadow-[0_18px_35px_rgba(0,0,0,0.9)]
      "
    >
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
        {title}
      </h1>

      <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl">
        {overview}
      </p>

      <div className="flex flex-wrap gap-3 md:gap-4 pt-1">
        <button
          type="button"
          className="
            bg-white/90 text-black  
            px-5 py-2
            rounded-lg font-semibold 
            hover:bg-white
            cursor-pointer
          "
        >
          Play
        </button>

        <button
          type="button"
          className="
            bg-white/20 text-white  
            px-5 py-2
            rounded-lg font-semibold 
            hover:bg-white/30
            cursor-pointer
          "
        >
          More Info
        </button>
      </div>
    </div>
  );
}

export default VideoTitle;
