import { signOut, onAuthStateChanged } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { auth } from "../utils/firebase";
import { login, logout } from "../utils/userSlice";
import type { RootState } from "../utils/appStore";
import { LOGO } from "../utils/constants";
import { toggleGptSearchView } from "../utils/gptSlice";
import { SUPPORTED_LANGUAGES } from "../utils/constants";
import { changeLanguage } from "../utils/configSlice";

function Header() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store: RootState) => store.user);
  const showGpt = useSelector((store: RootState) => store.gpt.showGptSearch);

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

  const handleGptSearchClick = () => {
    dispatch(toggleGptSearchView({ showGptSearch: !showGpt }));
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(changeLanguage({ lang: e.target.value }));
  };

  const handleSignOut = async () => {
    await signOut(auth);
    navigate("/");
  };

  const logoClick = () => {
    if (user?.uid) {
      navigate("/browse");
    }
  };

  return (
    <div className="absolute top-0 left-0 w-full z-50 bg-transparent px-6 md:px-16 lg:px-24">
      <div className="max-w-[1600px] mx-auto flex flex-col items-center gap-5 py-2 md:flex-row md:justify-between md:items-center">
        <img
          src={LOGO}
          alt="logo"
          onClick={logoClick}
          className={`w-44 mx-auto md:mx-0 ${
            user?.uid ? "cursor-pointer hover:opacity-80" : "cursor-default"
          }`}
        />
        {user?.uid && (
          <div className="flex items-center gap-3">
            {showGpt && (
              <select
                onChange={handleLanguageChange}
                className="text-white bg-red-600 h-8 w-24 rounded-lg text-xs cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.identifier} value={lang.identifier}>
                    {lang.name}
                  </option>
                ))}
              </select>
            )}

            <button
              onClick={handleGptSearchClick}
              className="text-white bg-red-600 h-8 w-20 rounded-lg"
            >
              AI Search
            </button>

            <button
              onClick={handleSignOut}
              className="text-white text-sm hover:underline"
            >
              (Sign Out)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Header;
