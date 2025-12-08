
import { useSelector } from "react-redux";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import GptSearch from "./GptSearch";
import Header from "./Header";
import MainContainer from "./MainContainer";
import ScrollDarkner from "./ScrollDarkner";
import SecondaryContainer from "./SecondaryContainer";
import type { RootState } from "../utils/appStore";

function Browse(){
  const showGptSearch = useSelector((store:RootState)=> store.gpt.showGptSearch)
   
  useNowPlayingMovies();
    
    return(
        <div>
           <ScrollDarkner/>
            <Header/>
            {showGptSearch ?( 
               <GptSearch/>
            ):(
              <>
             <MainContainer/>
            <SecondaryContainer/>             
              </>
            )}
        </div>
    )
}

export default Browse;