import { useSelector } from "react-redux"
import type { RootState } from "../utils/appStore"
import MovieList from "./MovieList";


function GptMoviesSuggestion(){
    const{movieResults , movieNames , searchFor } = useSelector((store:RootState)=>store.gpt)
    if(movieNames.length === 0 || movieResults.length === 0 ) return null;
    return (
        <div className=" min-h-screen pb-20 pt-10">
           <h1 className="text-xl sm:text-2xl font-bold ml-5 mb-6">
                Result for: <span className="text-red-500">{searchFor}</span>
            </h1>
            <div className="w-full h-[1px] bg-red-500 mb-3"></div>
            {movieNames.map((movieName , index)=>(
                <MovieList key={movieName} title={movieName} movies={movieResults[index] || []}/>
            ))}  
        </div>
    )
}

export default GptMoviesSuggestion