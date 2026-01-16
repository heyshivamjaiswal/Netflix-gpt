import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import lang from "../utils/languageConst";
import type { LangKey } from "../utils/languageConst";
import { useRef } from "react";
import groq from "../utils/groqAi";
import { API_OPTIONS } from "../utils/constants";
import {
  addGptMovieResult,
  startGptSearch,
  setGptError,
} from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";

function GptSearchBar() {
  const dispatch = useDispatch();
  const loading = useSelector((store: RootState) => store.gpt.loading);

  const searchText = useRef<HTMLInputElement | null>(null);

  const langKey = useSelector((store: RootState) => store.config.lang) as LangKey;
  const currentLang = lang[langKey] ?? lang.en;

  const searchMovieTMDB = async (movie: string) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(changeLanguage({ lang: e.target.value }));
  };

  const handleGptSearchClick = async () => {
    const query = searchText.current?.value?.trim();
    if (!query) return;

    try {
      dispatch(startGptSearch({ searchFor: query }));

      const gptQuery =
        "Act as a Movie Recommendation system and suggest some movies for the query :" +
        query +
        ". only give names of 5 movies, comma separated.";

      const gptResults = await groq.chat.completions.create({
        messages: [{ role: "user", content: gptQuery }],
        model: "openai/gpt-oss-20b",
      });

      const rawText = gptResults.choices[0]?.message?.content || "";

      const gptMovies = rawText
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean);

      if (gptMovies.length === 0) {
        throw new Error("AI returned empty result");
      }

      const tmdbResults = await Promise.all(
        gptMovies.map((movie) => searchMovieTMDB(movie))
      );

      dispatch(
        addGptMovieResult({
          movieNames: gptMovies,
          movieResults: tmdbResults,
        })
      );
    } catch (err) {
      console.error(err);
      dispatch(
        setGptError(
          "Something went wrong while fetching recommendations. Please try again."
        )
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleGptSearchClick();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        flex flex-col sm:flex-row gap-3
        bg-white/5
        border border-white/10
        rounded-2xl
        p-3
        w-full
      "
    >
      <div className="flex gap-3 w-full">
        {/* Language Selector */}
        <select
          value={langKey}
          onChange={handleLanguageChange}
          className="
            h-10
            px-3
            rounded-xl
            bg-black/40
            border border-white/10
            text-white
            text-sm
            outline-none
            shrink-0
          "
        >
          <option value="en">English</option>
          <option value="hindi">हिंदी</option>
          <option value="spanish">Español</option>
        </select>

        {/* Search Input */}
        <input
          ref={searchText}
          type="text"
          className="
            flex-1
            min-w-0
            h-10
            px-4
            rounded-xl
            bg-black/40
            border border-white/10
            text-white
            placeholder-gray-500
            outline-none
            focus:border-white/20
          "
          placeholder={currentLang.gptSearchPlaceholder}
        />
      </div>

      {/* Search Button */}
      <button
        type="submit"
        disabled={loading}
        className="
          h-10
          px-6
          rounded-xl
          bg-white text-black
          hover:bg-white/90
          transition
          font-medium
          disabled:opacity-50
          disabled:cursor-not-allowed
          w-full sm:w-auto
        "
      >
        {loading ? "Searching..." : currentLang.search}
      </button>
    </form>
  );
}

export default GptSearchBar;
