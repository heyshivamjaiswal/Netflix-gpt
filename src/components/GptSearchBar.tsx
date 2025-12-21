import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../utils/appStore";
import lang from "../utils/languageConst";
import type { LangKey } from "../utils/languageConst";
import { useRef } from "react";
import groq from "../utils/groqAi";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";


function GptSearchBar() {
  const dispatch = useDispatch()

  const searchText = useRef<HTMLInputElement| null>(null);
  const langKey = useSelector((store:RootState)=>store.config.lang) as  LangKey;
 const currentLang =
    lang[langKey as keyof typeof lang] ?? lang.en;

    const searchMovieTMDB = async (movie:string)=>{
      const data = await fetch(
        "https://api.themoviedb.org/3/search/movie?query="+
        movie+
        "&include_adult=false&language=en-US&page=1",
        API_OPTIONS
      );
      const json = await data.json();
      return json.results;
    }

   const handleGptSearchClick = async ()=>{
    console.log(searchText.current?.value || "")
    //make api call to gpt api and get movie results
     
    const gptQuery = "Act as a Moive Recommendation system and suggest some movies for the query :"+
    searchText.current?.value + 
    ".only give names of 5 movies , comma seperated like the example result given ahead. Example Gadar , Sholey , Don , Golmal , Krish";

    const gptResults = await groq.chat.completions.create({
         messages: [
      {
        role: "user",
        content: gptQuery,
      }, 
    ],
    model: "openai/gpt-oss-20b"
    })
    console.log(gptResults.choices[0]?.message.content || ""); 

    const rawText = gptResults.choices[0]?.message?.content || "";
    const gptMovies = rawText.split(",")
    .map((m)=>m.trim())
    .filter(Boolean);


    const tmdbResults = await Promise.all(
      gptMovies.map((movie)=>searchMovieTMDB(movie))
    );  
     dispatch(addGptMovieResult({movieNames:gptMovies , movieResults: tmdbResults , searchFor:searchText.current?.value || ""}))

    } 

   const handleSubmit = (e: React.FormEvent)=> e.preventDefault();
   
  return (
      <div
      >
        <form onClick={handleSubmit}
         className="flex justify-center pt-38 items-center">
          <input 
          ref={searchText}
            type="text"
            className="
              p-3 rounded-2xl text-white font-bold w-120
              bg-black border-3 border-red-600
              h-12 transition-all duration-500 hover:shadow[0_0_25px_10px_rgba(0,200, 255, 0.8)] hover:scale-95
              outline-none 
              
            "
            placeholder={currentLang.gptSearchPlaceholder}
          />

          <button onClick={handleGptSearchClick}
            className="
              ml-3 px-5 py-2
              h-10
              sm:h-10
              sm:w-20
              rounded-2xl 
              bg-red-600 
              hover:bg-red-700 
              transition 
              text-white font-semibold
              
            "
          >
            {currentLang.search}
          </button>
        </form>
      </div>
  );
}

export default GptSearchBar;
