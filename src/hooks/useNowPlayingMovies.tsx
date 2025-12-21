import { useDispatch, useSelector } from "react-redux";
import { addNowPlayingMovies } from "../utils/moviesSlice";
import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import type { RootState } from "../utils/appStore";


const useNowPlayingMovies = ()=>{
     const dispatch = useDispatch();

     const nowPlayingMovies = useSelector((store:RootState)=>store.movies.nowPlayingMovies);

     const getNowPlaying = async ()=>{
        const data = await fetch('https://api.themoviedb.org/3/movie/now_playing',
            API_OPTIONS
        );
        const json  = await data.json();
        dispatch(addNowPlayingMovies(json.results));
     };

     useEffect(()=>{
      if (!nowPlayingMovies || nowPlayingMovies.length ===0) getNowPlaying()  
     },[])
}

export default useNowPlayingMovies;



