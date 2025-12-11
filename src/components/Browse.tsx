
// import { useSelector } from "react-redux";
// import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
// import GptSearch from "./GptSearch";
// import Header from "./Header";
// import MainContainer from "./MainContainer";
// import ScrollDarkner from "./ScrollDarkner";
// import SecondaryContainer from "./SecondaryContainer";
// import type { RootState } from "../utils/appStore";

// function Browse(){
//   const showGptSearch = useSelector((store:RootState)=> store.gpt.showGptSearch)
   
//   useNowPlayingMovies();
    
//     return(
//         <div>
//            <ScrollDarkner/>
// {showGptSearch ? (
//     <GptSearch/>
// ) : (
//     <>
//       <Header/>
//       <MainContainer/>
//       <SecondaryContainer/>
//     </>
// )}
          
//         </div>
//     )
// }

// Browse.tsx
import { useSelector } from "react-redux";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import GptSearch from "./GptSearch";
import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import type { RootState } from "../utils/appStore";

function Browse() {
  const showGptSearch = useSelector(
    (store: RootState) => store.gpt.showGptSearch
  );

  useNowPlayingMovies();

  return (
    <div className="min-h-screen 
     text-white">
      <Header />

      {showGptSearch ? (
        <GptSearch />
      ) : (
        <>
          <div className="relative">
          <MainContainer />
          <div className="bg-black">
          <SecondaryContainer />
          </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Browse;
