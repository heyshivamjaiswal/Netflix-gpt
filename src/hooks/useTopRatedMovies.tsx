import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../utils/appStore";
import { API_OPTIONS } from "../utils/constants";
import { addTopRatedMovies } from "../utils/moviesSlice";
import { useEffect } from "react";


const useTopRatedMovies = ()=>{
    const dispatch = useDispatch();

    const topRatedMovies = useSelector((store: RootState)=>store.movies.topRatedMovies);
    const getTopRatedMovies = async ()=>{
        const data = await fetch(
            'https://api.themoviedb.org/3/movie/top_rated',
            API_OPTIONS
        );
        const json = await data.json();
        dispatch(addTopRatedMovies(json.results));
    };
    useEffect(()=>{
        if (!topRatedMovies || topRatedMovies.length === 0) getTopRatedMovies();
    },[])
};

export default useTopRatedMovies;