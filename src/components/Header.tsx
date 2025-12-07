// Header.tsx
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { login, logout } from "../utils/userSlice";
import type { RootState } from "../utils/appStore";
import { AVATAR, LOGO } from "../utils/constants";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user);

  // 🔥 Sync Firebase auth -> Redux store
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

  // Log out
  const handleSignOut = () => {
    signOut(auth).then(() => {
      navigate("/");
    });
  };

  return (
   <div className="absolute top-0 left-0 w-full z-50 
     flex justify-between items-center 
     px-8 py-4 bg-gradient-to-b from-black/80 to-transparent">

      <img
        className="w-28 md:w-36 shrink-0"
        src={LOGO}
        alt="logo"
      />

      {user.uid && (
        <div className="flex items-center gap-4 shrink-0">
          <img
            className="w-8 md:w-10 rounded-lg cursor-pointer"
            src={AVATAR}
            alt="avatar-logo"
          />

          <button
            onClick={handleSignOut}
            className="text-white text-sm md:text-base hover:underlin"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

export default Header;
