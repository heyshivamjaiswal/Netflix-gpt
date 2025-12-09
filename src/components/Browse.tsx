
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
import ScrollDarkner from "./ScrollDarkner";
import SecondaryContainer from "./SecondaryContainer";
import type { RootState } from "../utils/appStore";

function Browse() {
  const showGptSearch = useSelector(
    (store: RootState) => store.gpt.showGptSearch
  );

  useNowPlayingMovies();

  return (
    <div className="min-h-screen bg-black text-white relative">
      <ScrollDarkner />

      {showGptSearch ? (
        <GptSearch />
      ) : (
        <>
          <Header />
          <MainContainer />
          <SecondaryContainer />
        </>
      )}
    </div>
  );
}

export default Browse;
