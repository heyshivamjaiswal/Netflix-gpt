import ShootingStarsBackground from "../animatedBg/ShootingStarsBackground";

function GptSearchBar() {
  return (
    <div className="relative min-h-screen flex items-center justify-center text-white">

      {/* ⭐ Animated Background */}
      <ShootingStarsBackground />

      {/* 🔥 Glowing Foreground Content */}
      <div className="
        relative z-10 
        p-10 
        rounded-2xl 
        backdrop-blur-xl 
        bg-white/5 
        shadow-[0_0_30px_rgba(255,255,255,0.15)]
        border border-white/20
      ">
        <form className="flex">
          <input
            type="text"
            className="
              p-4 rounded-xl text-black w-80
              outline-none 
              focus:ring-2 focus:ring-red-500
            "
            placeholder="What would you like to watch today?"
          />

          <button
            className="
              ml-3 px-5 py-3 
              rounded-xl 
              bg-red-600 
              hover:bg-red-700 
              transition 
              text-white font-semibold
              shadow-[0_0_20px_rgba(255,0,0,0.4)]
            "
          >
            Search
          </button>
        </form>
      </div>

    </div>
  );
}

export default GptSearchBar;
