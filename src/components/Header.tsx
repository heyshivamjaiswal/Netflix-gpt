// Header.tsx
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { login, logout } from "../utils/userSlice";
import type { RootState } from "../utils/appStore";
import { AVATAR, LOGO } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { SUPPORTED_LANGUAGES } from "../utils/constants";
import { changeLanguage } from "../utils/configSlice";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user);
  const showGpt = useSelector((store:RootState)=>store.gpt.showGptSearch)

  // Track login state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName } = user;
        dispatch(
          login({
            uid,
            email,
            name: displayName ?? null,
          })
        );

        // ONLY redirect if on login page
       navigate("/browse");
      } else {
        dispatch(logout());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = ()=>{
    //toggle GPT search
    dispatch(toggleGptSearchView({showGptSearch: !showGpt}))
  }

   const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  dispatch(changeLanguage({lang:e.target.value}));
}

  const handleSignOut = () => {
    signOut(auth).then(() => navigate("/"));
  };

  return (
    <div className="absolute top-0 w-screen  z-50 flex justify-between items-center px-7">
        
        {/* Logo */}
        <img
          className="w-44 mx-auto md:mx-0"
          src={LOGO}
          alt="logo"
        />

        {/* Show only after login */}
        {user.uid && (

          <div className="flex items-center gap-4">
            <img
              className="w-6 md:w-9 rounded-lg cursor-pointer"
              src={AVATAR}
              alt="avatar"
            />
            {showGpt &&
            <select onChange={handleLanguageChange}
            className="text-white bg-red-600 h-8 w-20 rounded-lg cursor-pointer">
              {SUPPORTED_LANGUAGES.map(lang=> <option key={lang.identifier} value={lang.identifier}>{lang.name}</option>)}
            </select>
            }
            <button onClick={handleGptSearchClick}
            className="text-white bg-red-600 h-8 w-20 rounded-lg cursor-pointer">AI Serach</button>
            <button
              onClick={handleSignOut}
              className="text-white text-sm md:text-base hover:underline"
            >
              (Sign Out)
            </button>
          </div>
        )}
      </div>
  );
}

export default Header;

// /// Header.tsx
// import { signOut, onAuthStateChanged } from "firebase/auth";
// import { useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { useEffect } from "react";
// import { auth } from "../utils/firebase";
// import { login, logout } from "../utils/userSlice";
// import type { RootState } from "../utils/appStore";
// import { toggleGptSearchView } from "../utils/gptSlice";
// import { SUPPORTED_LANGUAGES } from "../utils/constants";
// import { changeLanguage } from "../utils/configSlice";

// function Header() {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const user = useSelector((store: RootState) => store.user);
//   const showGpt = useSelector((store: RootState) => store.gpt.showGptSearch);
  

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) {
//         const { uid, email, displayName } = user;
//         dispatch(
//           login({
//             uid,
//             email,
//             name: displayName ?? null,
//           })
//         );
//         navigate("/browse");
//       } else {
//         dispatch(logout());
//         navigate("/");
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   const handleGptSearchClick = () => {
//     dispatch(toggleGptSearchView({ showGptSearch: !showGpt }));
//   };

//   const handleSignOut = () => {
//     signOut(auth).then(() => navigate("/"));
//   };

// const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//   dispatch(changeLanguage({lang:e.target.value}));
// };


//   const profileLabel = user?.name ?? user?.email ?? "";
//   const profileInitial = profileLabel
//     ? profileLabel.charAt(0).toUpperCase()
//     : "U";

//   return (
//     <header className="fixed top-0 left-0 w-full z-40">
//       <div
//         className="
//           flex items-center justify-between
//           px-6 py-3 
//           bg-gradient-to-b from-black/80 via-black/50 to-transparent
//         "
//       >
//         {/* Logo text */}
//         <h1 className="text-3xl font-extrabold text-red-600 drop-shadow-[0_0_10px_rgba(255,0,0,0.6)]">
//           CineMind
//         </h1>

//         {user.uid && (
//           <div className="flex items-center gap-3 sm:gap-4">
//             {showGpt &&
//             <select onChange={handleLanguageChange}
//             className="p-2 bg-red-600 hover:bg-red-700 
//                 text-xs sm:text-sm font-bold text-white
//                 px-4 py-1.5 rounded-xl outline-none
//                 shadow-[0_0_14px_rgba(255,0,0,0.7)]
//                 transition">
//               {SUPPORTED_LANGUAGES.map(lang=> <option key={lang.identifier} value={lang.identifier}>{lang.name}</option>)}
//             </select>
//             }
//             <div className="hidden sm:flex items-center gap-2">
//               <div
//                 className="
//                   w-9 h-9 rounded-full 
//                   bg-red-600 
//                   flex items-center justify-center 
//                   text-white font-semibold
//                   shadow-[0_0_12px_rgba(255,0,0,0.7)]
//                 "
//               >
//                 {profileInitial}
//               </div>
//               <span className="text-xs md:text-sm text-gray-200 max-w-[150px] truncate">
//                 {profileLabel}
//               </span>
//             </div>

//             <button
//               onClick={handleGptSearchClick}
//               className="
//                 px-4 py-1.5 rounded-xl
//                 bg-red-600 hover:bg-red-700 
//                 text-xs sm:text-sm font-medium
//                 shadow-[0_0_14px_rgba(255,0,0,0.7)]
//                 transition
//               "
//             >
//               {showGpt ? "Homepage": "AI Search"}
//             </button>

//             <button
//               onClick={handleSignOut}
//               className="
//                 text-xs sm:text-sm 
//                 text-gray-200 hover:text-white 
//                 hover:underline
//               "
//             >
//               Sign Out
//             </button>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// }

// export default Header;
