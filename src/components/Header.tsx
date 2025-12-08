// // Header.tsx
// import { signOut, onAuthStateChanged } from "firebase/auth";
// import { useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";
// import { useEffect } from "react";
// import { auth } from "../utils/firebase";
// import { login, logout } from "../utils/userSlice";
// import type { RootState } from "../utils/appStore";
// import { AVATAR, LOGO } from "../utils/constants";
// import { toggleGptSearchView } from "../utils/GptSlice";

// function Header() {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const user = useSelector((store: RootState) => store.user);
//   const showGpt = useSelector((store:RootState)=>store.gpt.showGptSearch)

//   // Track login state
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

//         // ONLY redirect if on login page
//        navigate("/browse");
//       } else {
//         dispatch(logout());
//         navigate("/");
//       }
//     });

//     return () => unsubscribe();
//   }, []);

//   const handleGptSearchClick = ()=>{
//     //toggle GPT search
//     dispatch(toggleGptSearchView({showGptSearch: !showGpt}))
//   }

//   const handleSignOut = () => {
//     signOut(auth).then(() => navigate("/"));
//   };

//   return (
//     <div className="absolute w-screen px-8 py-2 bg-linear-to-b from-black z-5 flex gap-250">
        
//         {/* Logo */}
//         <img
//           className="w-44 mx-auto md:mx-0"
//           src={LOGO}
//           alt="logo"
//         />

//         {/* Show only after login */}
//         {user.uid && (
//           <div className="flex items-center gap-4">
//             <img
//               className="w-6 md:w-9 rounded-lg cursor-pointer"
//               src={AVATAR}
//               alt="avatar"
//             />
//             <button onClick={handleGptSearchClick}
//             className="text-white bg-red-600 h-8 w-20 rounded-lg cursor-pointer">AI Serach</button>
//             <button
//               onClick={handleSignOut}
//               className="text-white text-sm md:text-base hover:underline"
//             >
//               (Sign Out)
//             </button>
//           </div>
//         )}
//       </div>
//   );
// }

// export default Header;

// Header.tsx
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { login, logout } from "../utils/userSlice";
import type { RootState } from "../utils/appStore";
import { toggleGptSearchView } from "../utils/GptSlice";

// 🔥 Animated title instead of logo image
import AnimatedTitle from "../animatedBg/AnimatedTitle";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user);
  const showGpt = useSelector((store: RootState) => store.gpt.showGptSearch);

  // Track login state (same logic)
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
        navigate("/browse");
      } else {
        dispatch(logout());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleGptSearchClick = () => {
    // toggle GPT search (logic same)
    dispatch(toggleGptSearchView({ showGptSearch: !showGpt }));
  };

  const handleSignOut = () => {
    signOut(auth).then(() => navigate("/"));
  };

  const profileLabel = user?.name ?? user?.email ?? "";
  const profileInitial = profileLabel
    ? profileLabel.charAt(0).toUpperCase()
    : "U";

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div
        className="
          flex items-center justify-between
          px-4 sm:px-6 md:px-10
          py-3
          bg-gradient-to-b from-black/90 via-black/60 to-transparent
          backdrop-blur-md
        "
      >
        {/* 🔴 Animated NetflixGPT title */}
        <AnimatedTitle
          wrapperClassName="!w-auto !mt-0 !justify-start"
          titleClassName="!text-2xl sm:!text-3xl"
        />

        {/* Show only after login */}
        {user.uid && (
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Avatar chip (no image, just initial) */}
            <div
              className="
                hidden sm:flex items-center gap-2 
                px-3 py-1 
                rounded-full 
                bg-white/5 
                border border-white/15
                backdrop-blur-sm
              "
            >
              <div
                className="
                  w-8 h-8 
                  rounded-full 
                  flex items-center justify-center 
                  bg-red-600 
                  text-sm font-semibold
                  shadow-[0_0_12px_rgba(255,0,0,0.7)]
                "
              >
                {profileInitial}
              </div>
              {profileLabel && (
                <span className="text-xs md:text-sm text-gray-200 max-w-[140px] truncate">
                  {profileLabel}
                </span>
              )}
            </div>

            {/* AI Search button */}
            <button
              onClick={handleGptSearchClick}
              className="
                h-9 px-4 
                rounded-lg 
                text-xs sm:text-sm md:text-base
                font-medium
                bg-red-600 
                hover:bg-red-700 
                shadow-[0_0_16px_rgba(255,0,0,0.7)]
                transition
              "
            >
              AI Search
            </button>

            {/* Sign out */}
            <button
              onClick={handleSignOut}
              className="
                text-xs sm:text-sm 
                text-gray-200 
                hover:text-white 
                hover:underline
                transition
              "
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;

