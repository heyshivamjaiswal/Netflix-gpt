import { useSelector } from "react-redux";
import ShootingStarsBackground from "../animatedBg/ShootingStarsBackground";
import type { RootState } from "../utils/appStore";
import lang from "../utils/languageConst";
import type { LangKey } from "../utils/languageConst";

function GptSearchBar() {

  const langKey = useSelector((store:RootState)=>store.config.lang) as  LangKey;
 const currentLang =
    lang[langKey as keyof typeof lang] ?? lang.en;
  return (
    <div className="relative min-h-screen flex items-center justify-center text-white">
      <ShootingStarsBackground
        starCount={400}
        shootingChance={0.08}
        maxShooting={6}
      />

      <div
        className="
          relative z-10 
          p-4
          rounded-2xl 
          backdrop-blur-xl 
          bg-white/5 
          shadow-[0_0_30px_rgba(255,255,255,0.15)]
          border border-white/20
        "
      >
        <form className="flex items-center">
          <input
            type="text"
            className="
              p-3 rounded-xl text-white w-[340px]
              bg-black/40
              outline-none 
              focus:ring-2 focus:ring-red-500
            "
            placeholder={currentLang.gptSearchPlaceholder}
          />

          <button
            className="
              ml-3 px-5 py-2
              rounded-2xl 
              bg-red-600 
              hover:bg-red-700 
              transition 
              text-white font-semibold
              shadow-[0_0_20px_rgba(255,0,0,0.4)]
            "
          >
            {currentLang.search}
          </button>
        </form>
      </div>
    </div>
  );
}

export default GptSearchBar;
