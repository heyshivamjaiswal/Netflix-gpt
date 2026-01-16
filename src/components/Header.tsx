import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { login, logout } from "../utils/userSlice";
import type { RootState } from "../utils/appStore";
import { LOGO } from "../utils/constants";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user);

  const isAuthPage = location.pathname === "/";
  const isOnGptPage = location.pathname === "/browse/searchGpt";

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
      } else {
        dispatch(logout());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  if (isAuthPage || !user?.uid) return null;

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/");
  };

  const logoClick = () => {
    navigate("/browse");
  };

  const handleGptClick = () => {
    navigate(isOnGptPage ? "/browse" : "/browse/searchGpt");
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 pointer-events-none">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between px-3 sm:px-6 md:px-12 h-14 sm:h-16">
        {/* Logo */}
        <img
          src={LOGO}
          alt="logo"
          onClick={logoClick}
          className="
            w-20 sm:w-24 md:w-28
            cursor-pointer
            hover:opacity-80
            transition
            drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]
            pointer-events-auto
          "
        />

        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
          {/* GPT / Back Button */}
          <button
            onClick={handleGptClick}
            className="
              h-9 sm:h-10
              px-3 sm:px-4
              min-w-[90px] sm:min-w-[120px]
              rounded-lg
              bg-white/90
              text-black
              hover:bg-white
              transition
              text-xs sm:text-sm
              font-medium
              whitespace-nowrap
              shadow-lg
            "
          >
            {isOnGptPage ? "Back to Home" : "AI Search"}
          </button>

          {/* Sign Out */}
          <button
            onClick={handleSignOut}
            className="
              h-9 sm:h-10
              px-3 sm:px-4
              min-w-[90px] sm:min-w-[120px]
              rounded-lg
              bg-black/60
              border border-white/30
              text-white
              hover:bg-black/80
              transition
              text-xs sm:text-sm
              whitespace-nowrap
              shadow-lg
            "
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
